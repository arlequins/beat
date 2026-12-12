import type { Metadata } from "next";
import { HomeIndex } from "~/components/blog/home-index";
import { portfolioMeta } from "~/lib/portfolio-meta";

export const metadata: Metadata = portfolioMeta("en");
export function KoreanHome() {
  return <HomeIndex locale="ko" />;
}
export default function HomePage() {
  return <HomeIndex locale="en" />;
}
