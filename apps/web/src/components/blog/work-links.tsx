import { siteConfig } from "~/config/site";
import type { PortfolioProject } from "~/lib/blog-data";
import type { Locale } from "~/lib/i18n";
export function WorkLinks({
  project,
  locale,
}: {
  project: PortfolioProject;
  locale: Locale;
}) {
  const text = {
    ko: ["구현 코드 보기", "채용 문의", "공개 사이트 보기"],
    ja: ["実装を見る", "採用のご相談", "公開サイトを見る"],
    en: ["Explore the code", "Get in touch", "Open live site"],
  }[locale];
  return (
    <div className="portfolio-links mt-6">
      <a href={project.evidence}>{text[0]}</a>
      {project.slug === "beat" ? (
        <a
          href={`https://arlequins.github.io/beat/${locale === "en" ? "" : `${locale}/`}`}
        >
          {text[2]}
        </a>
      ) : null}
      <a href={`mailto:${siteConfig.email}`}>{text[1]}</a>
    </div>
  );
}
