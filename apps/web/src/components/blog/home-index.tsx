import {
  ArrowUpRight,
  BookOpen,
  NotebookPen,
  Sparkles,
  Utensils,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CitationLab } from "~/components/blog/citation-lab";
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
      "한국에서 웹 개발을 시작해 2017년 일본으로 옮겼습니다. 개발팀 리더와 테크 리드를 거쳐 2025년부터 IDOM에서 개발하고 있습니다. 개인 프로젝트에서는 문서 버전을 추적하는 AI 비서와 답변의 인용 오류를 찾는 평가 하네스를 직접 설계하고 AWS에서 서비스를 운영합니다.",
    open: "도쿄 또는 한국에서 AI 에이전트, LLM 평가, 개발 도구, 제품 개발과 테크 리드 직무를 찾습니다.",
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
      "I started building web software in Korea and moved to Japan in 2017. After leading a development team and working as a tech lead, I joined IDOM in 2025. My independent work includes an AI assistant that tracks document versions and an evaluation harness that flags missing or incorrect citations.",
    open: "Open to roles in Tokyo or Korea in applied AI, LLM evaluation, developer tools, product engineering and technical leadership.",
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
      "韓国でWeb開発を始め、2017年に来日しました。開発チームリーダーとテックリードを経て、2025年からIDOMで開発に携わっています。個人では出典の版を記録するAIアシスタントや、引用の抜けや誤りを検出する評価基盤を開発し、AWSでサービスを運用しています。",
    open: "東京・韓国のいずれでも勤務可能です。AIエージェント開発、LLM評価、開発者向けツール、プロダクト開発、テックリードのご相談を歓迎します。",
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
  const replayUrl = siteAssetPath(`/agent-lab/replay.html?lang=${locale}`);
  const replay = {
    ko: [
      "모델 실측 비교",
      "15번 더 물었는데 정답은 몇 개 늘었을까?",
      "같은 도서관 질문 12개에 두 모델이 고른 출처를 검토하고, 재시도에 든 시간과 토큰을 비교하세요.",
    ],
    ja: [
      "モデルの実測比較",
      "15回聞き直すと、正解は何問増えるか。",
      "図書館に関する12問で、2つのモデルが選んだ根拠を確かめ、再試行にかかった時間とトークン数を比較できます。",
    ],
    en: [
      "Compare model runs",
      "What did 15 extra calls buy?",
      "Review the sources two models picked for 12 library questions. Toggle retries to see the time and tokens they used.",
    ],
  }[locale];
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
              {siteConfig.authorHandle} <span>/</span> Tokyo
            </p>
            <h1 className="index-signature">{text.role}</h1>
            <p className="index-role">{text.pitch}</p>
            <p className="portfolio-stack">
              TypeScript · React · Java · Python · AWS · Terraform
            </p>
            <p className="career-open">{text.open}</p>
            <div className="portfolio-links">
              <a href={`mailto:${siteConfig.email}`}>
                {text.contact}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#work">{text.featuredWork}</a>
              <a href={replayUrl}>{replay[0]}</a>
              <a href="#citation-lab">
                {
                  {
                    ko: "AI 평가 체험",
                    ja: "AI評価を試す",
                    en: "Try the AI demo",
                  }[locale]
                }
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
          <a className="model-replay" href={replayUrl}>
            <span>
              AI AGENT ENGINEERING LAB{" "}
              <ArrowUpRight aria-hidden="true" size={17} />
            </span>
            <strong>{replay[1]}</strong>
            <p>{replay[2]}</p>
          </a>
          <CitationLab locale={locale} />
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
            href="https://github.com/arlequins/arlequins/blob/main/evaluation.md"
          >
            {
              {
                ko: "평가기 테스트 결과 보기 — 합성 오류 28건 탐지",
                ja: "評価基盤の検証結果を見る（意図的に加えた誤り28件を検出）",
                en: "See how the evaluator caught 28 injected faults",
              }[locale]
            }
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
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
