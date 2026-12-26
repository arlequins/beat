import { vi } from "vitest";

vi.mock("./src/google-identities", () => ({
  ownerDigest:
    "c8cd3c6427301eaf6665bccacd65ddb614527acc843a15463e3faba57124c351",
  readerDigest:
    "d108b279434fe1d54ac0f1da633564604b26c2e0e221d108b0fbadb87aba02c0",
}));
