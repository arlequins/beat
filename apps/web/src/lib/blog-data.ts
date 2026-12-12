export type PortfolioProject = {
  challenge: string;
  description: string;
  highlights: string[];
  image?: string;
  outcome: string;
  repository: string;
  evidence: string;
  role: string;
  slug: string;
  stack: string[];
  title: string;
  year: string;
};
export const projects: PortfolioProject[] = [
  {
    title: "Beat — 다국어 웹 서비스",
    description:
      "일본어·한국어·영어로 글을 읽는 공개 사이트와 로그인해야 쓰는 관리 기능을 한 서비스에서 운영합니다.",
    challenge:
      "공개 글은 API에 문제가 생겨도 읽을 수 있어야 합니다. 관리자가 데이터를 잘못 바꿨을 때는 이전 상태를 복구할 수 있어야 합니다.",
    highlights: [
      "Next.js로 공개 페이지를 미리 생성해 GitHub Pages에 배포했습니다.",
      "인증과 쓰기 요청은 Hono와 AWS Lambda에서 처리합니다.",
      "S3 객체의 버전을 관리하고 복구 시나리오를 자동 테스트합니다.",
    ],
    outcome:
      "공개 글은 API를 호출하지 않고 읽을 수 있습니다. 관리 기능은 별도로 배포하고, 복구 절차는 테스트로 검증합니다.",
    role: "풀스택 개발 · 운영",
    slug: "beat",
    stack: ["Next.js", "TypeScript", "AWS Lambda", "S3"],
    year: "2026",
    repository: "https://github.com/arlequins/beat",
    evidence:
      "https://github.com/arlequins/beat/blob/main/apps/api/src/state-recovery.test.ts",
    image: "/portfolio/ai-template-cover.png",
  },
  {
    title: "LINE UR — 임대주택 공실 알림",
    description:
      "도쿄와 인근 지역에서 관심 있는 UR 임대주택에 빈집이 나오면 LINE으로 알려주는 봇을 만들었습니다.",
    challenge:
      "여러 단지의 공실을 매번 확인하기는 어렵습니다. 같은 매물에 대한 반복 알림과 불필요한 실행 비용도 줄이고 싶었습니다.",
    highlights: [
      "관심 단지와 임대료 조건을 기준으로 매물을 선별합니다.",
      "알림 전송 기록을 남겨 중복을 걸러냅니다.",
      "정기 조회는 하나만 두고 최저가 검색은 LINE에서 요청할 때 실행합니다.",
    ],
    outcome:
      "조건에 맞는 공실은 알림으로 받고, 더 찾아볼 때는 LINE 안에서 가격을 비교할 수 있습니다.",
    role: "서비스 설계 · 백엔드",
    slug: "line-ur-bot",
    stack: ["TypeScript", "Firebase", "LINE Messaging API"],
    year: "2026",
    repository: "https://github.com/arlequins/line-ur-bot",
    evidence:
      "https://github.com/arlequins/line-ur-bot/blob/main/functions/src/application/rentals/monitor-rentals.ts",
  },
  {
    title: "Beat Agent — 근거를 남기는 AI 비서",
    description:
      "답변을 만든 시점에 어떤 문서를 참고했는지 나중에도 확인할 수 있게 설계한 개인 비서입니다.",
    challenge:
      "문서가 바뀌면 최신 버전만으로는 과거 답변의 근거를 설명하기 어렵습니다.",
    highlights: [
      "검토한 문서와 기억을 버전별로 묶어 평가합니다.",
      "평가를 통과한 버전만 답변에 사용합니다.",
      "답변의 인용 정보에 지식 버전 식별자를 기록합니다.",
    ],
    outcome:
      "문서가 갱신돼도 답변 당시의 근거를 추적할 수 있습니다. 같은 사용자의 동시 요청은 분리해 처리 충돌을 막습니다.",
    role: "AI 애플리케이션 · 데이터 설계",
    slug: "beat-agent",
    stack: ["TypeScript", "S3", "OpenID Connect"],
    year: "2026",
    repository: "https://github.com/arlequins/beat-agent",
    evidence:
      "https://github.com/arlequins/beat-agent/blob/main/packages/agent-core/src/evaluation.test.ts",
  },
];
const legacy: Record<string, string> = {
  "beat-template": "beat",
  "portfolio-as-a-product": "beat",
  "agent-assisted-product-workflow": "beat-agent",
};
export const workSlugs = [
  ...projects.map((p) => p.slug),
  ...Object.keys(legacy),
];
export const canonicalWork = (slug: string) => legacy[slug] ?? slug;
