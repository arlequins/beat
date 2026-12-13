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
    role: "AI 에이전트와 웹 제품을 만드는 엔지니어",
    pitch:
      "한국과 일본에서 개발자로 일했고 테크 리드 경험이 있습니다. 개인 프로젝트는 기획부터 AWS 운영까지 혼자 맡습니다. AI 답변이 참조한 문서 버전을 추적하고, 같은 질문으로 답변과 인용 근거를 반복 검증하는 평가 하네스를 만들었습니다.",
    open: "도쿄와 한국에서 AI 에이전트 개발, 개발 생산성 개선, 풀스택·테크 리드 제안을 받습니다.",
    contact: "채용 문의",
    lab: "AI 답변 평가 코드 보기",
    featuredWork: "개인 프로젝트",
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
    role: "AI & product engineer",
    pitch:
      "I am a former tech lead with engineering experience in Japan and Korea. I build personal projects independently, from prototype to production on AWS. I built an AI assistant that tracks source versions and an evaluation harness that checks answers and citations against a repeatable test set.",
    open: "Open to applied AI, developer tooling, full-stack and tech lead roles in Tokyo and Korea.",
    contact: "Get in touch",
    lab: "Explore the AI answer evaluation code",
    featuredWork: "Personal projects",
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
    role: "AI・プロダクトエンジニア",
    pitch:
      "日本と韓国で開発経験を積み、テックリードも務めました。個人開発では企画からAWSでの運用まで一人で手がけています。回答の出典を版ごとに追えるAIアシスタントや、同じ質問で回答と引用を繰り返し検証する評価ハーネスを作りました。",
    open: "東京を中心に、AIエージェント開発、開発生産性向上、フルスタック、テックリードの仕事を探しています。韓国勤務も可能です。",
    contact: "採用のご相談",
    lab: "技術資料 · AIの回答を評価するコードを見る",
    featuredWork: "個人プロジェクト",
    viewProject: "設計と実装を見る",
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
        <nav
          className="career-languages"
          aria-label={{ ja: "言語", ko: "언어", en: "Language" }[locale]}
        >
          {(["ja", "ko", "en"] as const).map((lang) => (
            <Link
              key={lang}
              prefetch={false}
              href={localePath(lang)}
              hrefLang={lang}
              lang={lang}
              aria-current={lang === locale ? "page" : undefined}
            >
              {{ ja: "日本語", ko: "한국어", en: "English" }[lang]}
            </Link>
          ))}
        </nav>
        <header className="portfolio-intro">
          <div>
            <p className="portfolio-author">
              Wonho An <span>/</span> Tokyo
            </p>
            <h1 className="index-signature">{text.role}</h1>
            <p className="index-role">{text.pitch}</p>
            <p className="career-open">{text.open}</p>
            <div className="portfolio-links">
              <a href={`mailto:${siteConfig.email}`}>
                {text.contact}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#work">{text.featuredWork}</a>
              <a
                href={`https://www.linkedin.com/in/wonho-an-6432251a/${{ ja: "?locale=ja-JP", ko: "?locale=ko-KR", en: "" }[locale]}`}
              >
                LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={siteConfig.links.github}>
                GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <PortfolioKnot />
        </header>
        <section id="work" aria-labelledby="index-featured-title">
          {" "}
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
                <p className="portfolio-stack">
                  {projects[0].stack.join(" · ")}
                </p>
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
          <div className="career-pair">
            {projects.slice(1).map((p, i) => {
              const work = localizedProjectCopy(locale, p);
              return (
                <Link
                  key={p.slug}
                  href={localePath(locale, `/work/${p.slug}/`)}
                  prefetch={false}
                  className="career-card"
                >
                  <span className="career-number">
                    0{i + 2} / {i === 0 ? "AUTOMATION" : "APPLIED AI"}{" "}
                    <ArrowUpRight aria-hidden="true" size={19} />
                  </span>
                  <h2>{work.title}</h2>
                  <p>{work.description}</p>
                  <strong>{p.stack.join(" · ")}</strong>
                </Link>
              );
            })}
          </div>
          <a
            className="career-lab"
            href="https://github.com/arlequins/template-knowledge-agent/blob/main/apps/indexer/src/evaluate-pilot-answers.ts"
          >
            {text.lab}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </section>{" "}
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
