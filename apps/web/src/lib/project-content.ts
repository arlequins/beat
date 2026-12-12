import { type PortfolioProject, projects } from "~/lib/blog-data";
import type { Locale } from "~/lib/i18n";
export type LocalizedProjectCopy = Pick<
  PortfolioProject,
  "title" | "description" | "challenge" | "highlights" | "outcome" | "role"
>;
const copy: Record<
  Exclude<Locale, "ko">,
  Record<string, LocalizedProjectCopy>
> = {
  ja: {
    beat: {
      title: "Beat — 多言語ウェブサービス",
      description:
        "日本語・韓国語・英語で記事を読めるサイトを開発し、公開ページと管理機能を分けて運用しています。",
      challenge:
        "APIが停止しても記事を読めることと、管理画面で誤って更新したデータを復元できることが要件でした。",
      highlights: [
        "Next.jsで記事を静的に生成し、GitHub Pagesで配信。",
        "認証と書き込み処理はHonoとAWS Lambdaで実装。",
        "S3のバージョニングを使い、復元処理を自動テストで検証。",
      ],
      outcome:
        "記事の閲覧はAPIの稼働状況に左右されません。管理機能だけを更新でき、データの復元手順も繰り返し検証できます。",
      role: "フルスタック開発・運用",
    },
    "line-ur-bot": {
      title: "LINE UR — 空室通知ボット",
      description:
        "東京・神奈川・千葉で気になるUR賃貸住宅に空きが出ると、LINEに通知するボットを作りました。",
      challenge:
        "複数の団地を毎日チェックするのは手間です。同じ部屋の通知が何度も届くことや、不要な定期実行も避けたいと考えました。",
      highlights: [
        "希望する団地と家賃の条件で候補を絞り込みます。",
        "通知履歴を保存し、同じ物件の重複通知を抑えます。",
        "定期実行は空室確認の1本に絞り、最安値の検索はLINEからのリクエスト時に実行します。",
      ],
      outcome:
        "条件に合う空室は通知で把握し、詳しく探したいときはLINEの中で家賃を比較できます。",
      role: "サービス設計・バックエンド開発",
    },
    "beat-agent": {
      title: "Beat Agent — 出典を追えるAIアシスタント",
      description:
        "回答を作った時点でどの版の資料を参照したのか、後からたどれる個人向けAIアシスタントです。",
      challenge:
        "資料が更新されると、最新版を見ても過去の回答の根拠を説明できないことがあります。",
      highlights: [
        "確認済みの資料と記憶をバージョン単位で管理します。",
        "評価に合格したバージョンだけを回答に使います。",
        "回答の引用情報に、参照した知識のバージョンIDを記録します。",
      ],
      outcome:
        "資料の更新後も回答時の出典を確認できます。同じ利用者から処理中に別の依頼が届いた場合は、完了見込みを返します。",
      role: "AIアプリ開発・データ設計",
    },
  },
  en: {
    beat: {
      title: "Beat — Multilingual publishing",
      description:
        "I run a publishing site in Japanese, Korean and English, with separate delivery paths for readers and editors.",
      challenge:
        "Readers should be able to open articles during an API outage. Editors need a way to recover from an accidental change.",
      highlights: [
        "I generate static articles with Next.js and serve them on GitHub Pages.",
        "Hono on AWS Lambda handles authentication and writes.",
        "I use versioned S3 objects and automated recovery tests.",
      ],
      outcome:
        "Articles load independently of the API. I can deploy the editor separately and test recovery before I need it.",
      role: "Full-stack development and operations",
    },
    "line-ur-bot": {
      title: "LINE UR — Rental alerts",
      description:
        "I built a LINE bot that watches selected UR rental properties in Tokyo, Kanagawa and Chiba.",
      challenge:
        "Checking multiple listings each day took time. I wanted timely alerts without repeated messages or unnecessary scheduled jobs.",
      highlights: [
        "I filter vacancies by property and rent preferences.",
        "I store notification history to suppress duplicate alerts.",
        "One scheduled job monitors vacancies. Price comparisons run on demand.",
      ],
      outcome:
        "I get matching vacancies in LINE and can compare rents in the same conversation.",
      role: "Product design and backend development",
    },
    "beat-agent": {
      title: "Beat Agent — Traceable AI answers",
      description:
        "I built a personal assistant that records which version of a document informed each answer.",
      challenge:
        "After a document changes, the latest copy may no longer explain an earlier answer.",
      highlights: [
        "I group reviewed documents and memories into versioned releases.",
        "Only releases that pass evaluation can serve answers.",
        "Each citation stores the knowledge release ID used at answer time.",
      ],
      outcome:
        "I can trace an answer to its original sources after updates. Overlapping requests from the same user receive an estimated completion time.",
      role: "AI application and data design",
    },
  },
};
export function localizedProjectCopy(
  locale: Locale,
  project: PortfolioProject,
): LocalizedProjectCopy {
  const authored =
    projects.find((item) => item.slug === project.slug) ?? project;
  return locale === "ko" ? authored : (copy[locale][project.slug] ?? authored);
}
export function projectPrimaryLink(project: PortfolioProject, locale: Locale) {
  return {
    href: project.repository,
    label: {
      ko: "GitHub 저장소 보기",
      ja: "GitHubで見る",
      en: "View GitHub repository",
    }[locale],
  };
}
