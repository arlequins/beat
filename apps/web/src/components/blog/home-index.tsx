import {
  ArrowUpRight,
  BookOpen,
  NotebookPen,
  Sparkles,
  Utensils,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HomeScene } from "~/components/blog/home-scene";
import { PortfolioKnot } from "~/components/blog/portfolio-knot";
import { siteAssetPath, siteConfig } from "~/config/site";
import { projects } from "~/lib/blog-data";
import { getStories } from "~/lib/fiction";
import { getNovelCollections } from "~/lib/fiction-catalog";
import { copy, type Locale, localePath } from "~/lib/i18n";
import { localizePost } from "~/lib/localized-content";
import { getPosts } from "~/lib/posts";
import { localizedProjectCopy } from "~/lib/project-content";

const labels = {
  ko: {
    latest: "최근 글",
    meals: "식사 기록",
    stories: "여백의 사람들",
    episodes: "화",
    novels: "편",
    projects: "프로젝트",
    all: "전체",
    korean: "한국어",
    role: "소프트웨어 엔지니어 · AI 협업 제품 개발",
    featuredWork: "대표 프로젝트",
    viewProject: "사례 보기",
    meetCharacters: "사람과 AI 협업자 소개",
  },
  en: {
    latest: "Latest notes",
    meals: "Meals & places",
    stories: "People in the Margins",
    episodes: "episodes",
    novels: "novels",
    projects: "Projects",
    all: "All",
    korean: "Korean",
    role: "Software engineer · AI-native product builder",
    featuredWork: "Featured work",
    viewProject: "View case study",
    meetCharacters: "About Arlequin & Lumen",
  },
  ja: {
    latest: "最近のノート",
    meals: "食事の記録",
    stories: "余白の人々",
    episodes: "話",
    novels: "作品",
    projects: "プロジェクト",
    all: "すべて",
    korean: "韓国語",
    role: "ソフトウェアエンジニア · AI 協働プロダクト開発",
    featuredWork: "注力したプロジェクト",
    viewProject: "事例を見る",
    meetCharacters: "人と AI の協働者について",
  },
};

export async function HomeIndex({ locale }: { locale: Locale }) {
  const [posts, stories] = await Promise.all([getPosts(), getStories()]);
  const novels = getNovelCollections(stories);
  const text = labels[locale];
  const featuredProject = projects[0]
    ? localizedProjectCopy(locale, projects[0])
    : undefined;
  return (
    <HomeScene>
      <div className="home-index">
        <header className="portfolio-intro">
          <div>
            <p className="portfolio-author">
              Wonho An <span>/</span> Arlequin
            </p>
            <h1 className="index-signature">
              {locale === "ko"
                ? "웹 제품을 설계하고 직접 운영합니다."
                : locale === "ja"
                  ? "ウェブサービスを設計し、運用しています。"
                  : "I build and run web products."}
            </h1>
            <p className="index-role">{text.role}</p>
            <div className="portfolio-links">
              <a href="#index-featured-title">
                {text.featuredWork}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={siteConfig.links.github}>
                GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={`mailto:${siteConfig.email}`}>
                {locale === "ko"
                  ? "이메일"
                  : locale === "ja"
                    ? "メール"
                    : "Email"}
              </a>
            </div>
          </div>
          <PortfolioKnot />
        </header>
        {projects[0] && featuredProject ? (
          <section
            aria-labelledby="index-featured-title"
            className="index-featured"
          >
            <p className="brand-eyebrow" id="index-featured-title">
              {text.featuredWork}
            </p>
            <div className="index-featured-copy">
              <h2>
                <Link
                  prefetch={false}
                  href={localePath(locale, `/work/${projects[0].slug}/`)}
                >
                  {featuredProject.title}
                </Link>
              </h2>
              <p>{featuredProject.description}</p>
              <p className="portfolio-stack">{projects[0].stack.join(" · ")}</p>
              <Link
                prefetch={false}
                className="index-featured-action"
                href={localePath(locale, `/work/${projects[0].slug}/`)}
              >
                {text.viewProject}
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
            {projects[0].image ? (
              <Link
                prefetch={false}
                aria-label={featuredProject.title}
                className="index-featured-media"
                href={localePath(locale, `/work/${projects[0].slug}/`)}
              >
                <Image
                  alt=""
                  className="object-cover"
                  fill
                  sizes="(max-width: 767px) 0px, 35vw"
                  src={siteAssetPath(projects[0].image)}
                />
              </Link>
            ) : null}
          </section>
        ) : null}
        <details className="index-projects" id="work">
          <summary>
            {text.projects}
            <span>{projects.length}</span>
          </summary>
          <ul>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  prefetch={false}
                  href={localePath(locale, `/work/${project.slug}/`)}
                >
                  {localizedProjectCopy(locale, project).title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        <nav
          className="index-destinations"
          aria-label={
            locale === "ko"
              ? "콘텐츠"
              : locale === "ja"
                ? "コンテンツ"
                : "Content"
          }
        >
          <Link
            prefetch={false}
            href={localePath(locale, "/posts/")}
            className="index-route index-route-writing"
          >
            <div className="index-route-top">
              <NotebookPen size={22} aria-hidden="true" />
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
            <span>{copy[locale].writing}</span>
            <span className="index-route-detail">{posts.length}</span>
          </Link>
          <Link
            prefetch={false}
            href={localePath(locale, "/gourmet/")}
            className="index-route index-route-gourmet"
          >
            <div className="index-route-top">
              <Utensils size={22} aria-hidden="true" />
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
            <span>Gourmet</span>
            <span className="index-route-detail">{text.meals}</span>
          </Link>
          <Link
            prefetch={false}
            href={localePath(locale, "/fiction/")}
            className="index-route index-route-fiction"
          >
            <div className="index-route-top">
              <BookOpen size={22} aria-hidden="true" />
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
            <span>{copy[locale].fiction}</span>
            <span className="index-route-detail">
              {novels.length} {text.novels}
            </span>
          </Link>
          <Link
            prefetch={false}
            href={localePath(locale, "/characters/")}
            className="index-route index-route-characters"
          >
            <div className="index-route-top">
              <Sparkles size={22} aria-hidden="true" />
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
            <span>{copy[locale].characters}</span>
            <span className="index-route-detail">{text.meetCharacters}</span>
          </Link>
        </nav>
        <section className="index-latest" aria-labelledby="index-latest">
          <div className="index-section-heading">
            <h2 id="index-latest">{text.latest}</h2>
            <Link prefetch={false} href={localePath(locale, "/posts/")}>
              {text.all}
            </Link>
          </div>
          <ul className="index-notes">
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <Link
                  prefetch={false}
                  href={localePath(locale, `/posts/${post.slug}/`)}
                >
                  <time dateTime={post.publishedAt}>
                    {post.publishedAt.slice(5).replace("-", ".")}
                  </time>
                  <span
                    title={
                      locale === "ko"
                        ? post.title
                        : (localizePost(locale, post)?.title ?? post.title)
                    }
                  >
                    {locale === "ko"
                      ? post.title
                      : (localizePost(locale, post)?.title ?? post.title)}
                  </span>
                  {post.reviewStatus === "unreviewed" ? (
                    <small>
                      {locale === "ko"
                        ? "미확정본"
                        : locale === "ja"
                          ? "未確認"
                          : "Unreviewed"}
                    </small>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="index-reading">
          {stories[0] ? (
            <Link
              prefetch={false}
              href={localePath(locale, "/fiction/")}
              className="index-fiction"
              aria-labelledby="index-fiction-title"
            >
              <div className="index-section-heading">
                <h2 id="index-fiction-title">{copy[locale].fiction}</h2>
                <span>{text.korean}</span>
              </div>
              <div className="index-fiction-list">
                {novels.map((novel) => (
                  <div className="index-fiction-novel" key={novel.series}>
                    <span className="index-story-series">{novel.title}</span>
                    <span>
                      {novel.stories.length}{" "}
                      {novel.unit === "story" ? text.novels : text.episodes} ·{" "}
                      {novel.world.title}
                    </span>
                  </div>
                ))}
                <span className="index-fiction-open">
                  {text.all}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ) : null}
        </div>
      </div>
    </HomeScene>
  );
}
