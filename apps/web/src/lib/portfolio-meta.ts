import type { Metadata } from "next";
import { siteUrl } from "~/config/site";
import { type Locale, localePath } from "~/lib/i18n";
import { localizedAlternates } from "~/lib/seo";
export function portfolioMeta(locale: Locale): Metadata {
  const [title, description] = {
    ja: [
      "arlequins｜東京のAI・プロダクトエンジニア",
      "韓国と日本で開発を経験し、現在はIDOMに勤務。東京・韓国で勤務可能です。LLM評価、AIエージェント、TypeScriptとAWSを使った個人開発のコードと検証結果を紹介します。",
    ],
    ko: [
      "arlequins · AI·프로덕트 엔지니어",
      "한국과 일본에서 개발팀 리더와 테크 리드를 거쳐 현재 IDOM에서 일합니다. 도쿄와 한국에서 근무 가능합니다. AI 에이전트, LLM 평가 도구와 AWS 서비스 코드를 확인하세요.",
    ],
    en: [
      "arlequins · AI & product engineer in Tokyo",
      "Tokyo-based engineer at IDOM with tech lead experience in Japan. Open to Tokyo or Korea. Explore my LLM evaluation tests, AI agents and TypeScript services on AWS.",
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
