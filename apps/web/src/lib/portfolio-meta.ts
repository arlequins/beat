import type { Metadata } from "next";
import { siteUrl } from "~/config/site";
import { type Locale, localePath } from "~/lib/i18n";
import { localizedAlternates } from "~/lib/seo";
export function portfolioMeta(locale: Locale): Metadata {
  const [title, description] = {
    ja: [
      "Wonho An｜東京のフルスタックエンジニア",
      "東京を拠点に、韓国での勤務も可能です。TypeScriptとAWSを使った多言語サービス、UR賃貸の空室通知、AIアシスタントの設計と実装を紹介します。",
    ],
    ko: [
      "Wonho An · 풀스택 엔지니어",
      "도쿄와 한국에서 풀스택·백엔드 포지션을 찾고 있습니다. 다국어 웹 서비스, LINE 공실 알림과 AI 비서의 설계와 코드를 소개합니다.",
    ],
    en: [
      "Wonho An · Full-stack engineer in Tokyo",
      "Open to roles in Tokyo and Korea. Explore my TypeScript and AWS work in publishing, rental alerts and AI assistants.",
    ],
  }[locale];
  const images = [siteUrl("portfolio/ai-template-cover.png")];
  return {
    title,
    description,
    alternates: localizedAlternates(locale),
    openGraph: {
      title,
      description,
      images,
      url: siteUrl(localePath(locale)),
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
