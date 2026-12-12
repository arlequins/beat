import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LocalizedWorkDetail } from "~/components/blog/localized-pages";
import { WorkLinks } from "~/components/blog/work-links";
import { siteAssetPath } from "~/config/site";
import { canonicalWork, workSlugs } from "~/lib/blog-data";
import { getProject } from "~/lib/github";
import { localePath } from "~/lib/i18n";
import {
  localizedProjectCopy,
  projectPrimaryLink,
} from "~/lib/project-content";
import { localizedAlternates } from "~/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return workSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProject(slug);
  const content = project ? localizedProjectCopy("en", project) : undefined;
  return {
    alternates: localizedAlternates("en", `/work/${canonicalWork(slug)}/`),
    description: content?.description ?? project?.description,
    title: content?.title ?? "Work",
  };
}

export async function KoreanWorkDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) notFound();
  const content = localizedProjectCopy("ko", project);
  const primaryLink = projectPrimaryLink(project, "ko");

  return (
    <article>
      <header className="brand-hero px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <Link
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-[#79e6e0]"
            href={`${localePath("ko")}#work`}
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> 프로젝트
          </Link>
          <p className="brand-eyebrow mt-12 text-[#f6c85f]">
            Arlequin / {project.year} · {content.role}
          </p>
          <h1 className="detail-title display-serif mt-5">{content.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
            {content.description}
          </p>
        </div>
      </header>
      <div className="px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-4xl">
          {project.image ? (
            <div className="relative aspect-[16/8] overflow-hidden border border-slate-900/15 shadow-[0.65rem_0.65rem_0_rgba(240,100,73,0.15)]">
              <Image
                alt={content.title}
                className="object-cover"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                src={siteAssetPath(project.image)}
              />
            </div>
          ) : null}
          {primaryLink ? (
            <a
              className="mt-10 inline-flex items-center gap-2 bg-[#111326] px-5 py-3 text-sm font-semibold text-white shadow-[0.3rem_0.3rem_0_#79e6e0] transition hover:-translate-y-1"
              href={primaryLink.href}
              rel="noreferrer"
              target="_blank"
            >
              {primaryLink.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ) : null}
          <WorkLinks project={project} locale={"ko"} />
          <div className="mt-16 grid gap-10 border-t border-[var(--line)] pt-10 sm:grid-cols-3">
            <h2 className="brand-eyebrow text-[var(--accent-foreground)]">
              도전 과제
            </h2>
            <p className="sm:col-span-2 leading-8 text-[var(--ink)]">
              {content.challenge}
            </p>
            <h2 className="brand-eyebrow text-[var(--accent-foreground)]">
              주요 작업
            </h2>
            <ul className="space-y-3 sm:col-span-2">
              {content.highlights.map((item) => (
                <li
                  className="border-l-2 border-[#f06449] pl-4 font-medium"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
            <h2 className="brand-eyebrow text-[var(--accent-foreground)]">
              결과
            </h2>
            <p className="sm:col-span-2 leading-8 text-[var(--ink)]">
              {content.outcome}
            </p>
          </div>
          <div className="mt-12 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                className="border border-[var(--line)] px-3 py-1 text-sm font-medium text-[var(--muted-foreground)]"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default async function WorkDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const page = await LocalizedWorkDetail({
    locale: "en",
    slug: (await props.params).slug,
  });
  if (!page) notFound();
  return page;
}
