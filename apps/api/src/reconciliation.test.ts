import {
  ListObjectsV2Command,
  ListObjectVersionsCommand,
  PutObjectCommand,
  type S3Client,
} from "@aws-sdk/client-s3";
import { afterEach, describe, expect, it, vi } from "vitest";

async function loadReconciliation() {
  vi.stubEnv("BEAT_AUTH_STATE_BUCKET", "beat-state");
  vi.stubEnv("BEAT_AUTH_LEDGER_BUCKET", "beat-ledger");
  vi.stubEnv("BEAT_AUTH_STATE_PREFIX", "v1");
  vi.stubEnv("BEAT_AUTH_LEDGER_RETENTION_DAYS", "365");
  vi.stubEnv("GITHUB_CONTENT_REPOSITORY", "arlequins/beat");
  vi.resetModules();
  return import("./reconciliation");
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("Beat production reconciliation", () => {
  it("writes deterministic Object Lock evidence without reading state bodies", async () => {
    const evidence = new Set<string>();
    const send = vi.fn(async (command: unknown) => {
      if (command instanceof ListObjectVersionsCommand) {
        if (command.input.Prefix === "v1/admins/")
          return {
            IsTruncated: false,
            Versions: [
              {
                ETag: '"admin-v2"',
                IsLatest: true,
                Key: "v1/admins/by-email/hash.json",
                LastModified: new Date("2026-08-06T01:00:00.000Z"),
                VersionId: "version-2",
              },
            ],
          };
        return { IsTruncated: false };
      }
      if (command instanceof PutObjectCommand) {
        const key = command.input.Key;
        if (!key) throw new Error("evidence key is required");
        if (evidence.has(key))
          throw Object.assign(new Error("exists"), {
            $metadata: { httpStatusCode: 412 },
            name: "PreconditionFailed",
          });
        evidence.add(key);
        expect(command.input).toMatchObject({
          Bucket: "beat-ledger",
          IfNoneMatch: "*",
          ObjectLockMode: "COMPLIANCE",
        });
        expect(String(command.input.Body)).not.toContain("passwordHash");
        return {};
      }
      throw new Error("unexpected command");
    });
    const client = { send } as unknown as S3Client;
    const reconciliation = await loadReconciliation();
    await expect(
      reconciliation.reconcileStateVersionAudit(client),
    ).resolves.toMatchObject({ checked: 1, newEvidence: 1 });
    await expect(
      reconciliation.reconcileStateVersionAudit(client),
    ).resolves.toMatchObject({ existingEvidence: 1, newEvidence: 0 });
    expect(
      send.mock.calls.some(
        ([command]) => command instanceof ListObjectVersionsCommand,
      ),
    ).toBe(true);
  });

  it("records durable-prefix delete markers for operator attention", async () => {
    const send = vi.fn(async (command: unknown) => {
      if (command instanceof ListObjectVersionsCommand) {
        if (command.input.Prefix === "v1/gourmet/")
          return {
            DeleteMarkers: [
              {
                IsLatest: true,
                Key: "v1/gourmet/entries/id/head.json",
                LastModified: new Date("2026-08-06T02:00:00.000Z"),
                VersionId: "deleted-version",
              },
            ],
            IsTruncated: false,
          };
        return { IsTruncated: false };
      }
      if (command instanceof PutObjectCommand) return {};
      throw new Error("unexpected command");
    });
    const reconciliation = await loadReconciliation();
    await expect(
      reconciliation.reconcileStateVersionAudit({
        send,
      } as unknown as S3Client),
    ).resolves.toMatchObject({
      checked: 1,
      unexpectedDeleteMarkers: 1,
    });
  });

  it("paginates S3 versions and reports an evidence write failure", async () => {
    let adminPages = 0;
    const send = vi.fn(async (command: unknown) => {
      if (command instanceof ListObjectVersionsCommand) {
        if (command.input.Prefix !== "v1/admins/")
          return { IsTruncated: false };
        adminPages += 1;
        if (adminPages === 1)
          return {
            IsTruncated: true,
            NextKeyMarker: "next-admin",
            NextVersionIdMarker: "next-version",
            Versions: [{ Key: "v1/admins/incomplete.json" }],
          };
        expect(command.input).toMatchObject({
          KeyMarker: "next-admin",
          VersionIdMarker: "next-version",
        });
        return {
          IsTruncated: false,
          Versions: [
            {
              ETag: '"admin-v1"',
              IsLatest: false,
              Key: "v1/admins/by-email/hash.json",
              LastModified: new Date("2026-08-06T03:00:00.000Z"),
              VersionId: "version-1",
            },
          ],
        };
      }
      if (command instanceof PutObjectCommand)
        throw new Error("ledger unavailable");
      throw new Error("unexpected command");
    });
    const reconciliation = await loadReconciliation();
    await expect(
      reconciliation.reconcileStateVersionAudit({
        send,
      } as unknown as S3Client),
    ).resolves.toMatchObject({
      checked: 1,
      failures: [
        {
          key: "v1/admins/by-email/hash.json",
          message: "ledger unavailable",
        },
      ],
      newEvidence: 0,
    });
    expect(adminPages).toBe(2);
  });
  it("skips a recorded version on a later ledger page without reading any payloads", async () => {
    let key: string | undefined;
    let writes = 0;
    const send = vi.fn(async (command: unknown) => {
      if (command instanceof ListObjectVersionsCommand) {
        return command.input.Prefix === "v1/admins/"
          ? {
              Versions: [
                {
                  Key: "v1/admins/a",
                  VersionId: "1",
                  LastModified: new Date(0),
                },
              ],
            }
          : {};
      }
      if (command instanceof ListObjectsV2Command) {
        expect(command.input.Bucket).toBe("beat-ledger");
        expect(command.input.Prefix).toBe("v1/events/system/");
        if (!command.input.ContinuationToken)
          return { IsTruncated: true, NextContinuationToken: "second" };
        return { Contents: [{ Key: key, Size: 200 }] };
      }
      if (command instanceof PutObjectCommand) {
        writes++;
        key = command.input.Key;
        expect(command.input.IfNoneMatch).toBe("*");
        return {};
      }
      throw new Error("unexpected command");
    });
    const { reconcileStateVersionAudit } = await loadReconciliation();
    const client = { send } as unknown as S3Client;
    expect((await reconcileStateVersionAudit(client)).newEvidence).toBe(1);
    expect((await reconcileStateVersionAudit(client)).existingEvidence).toBe(1);
    expect(writes).toBe(1);
    expect(
      send.mock.calls.filter(([c]) => c instanceof ListObjectsV2Command),
    ).toHaveLength(4);
  });
});
