"use client";

import { Check, FileText, X } from "lucide-react";
import { useState } from "react";
import type { Locale } from "~/lib/i18n";

const copy = {
  ko: {
    title: "출처가 맞으면 답변도 믿을 수 있을까요?",
    task: "같은 AI 답변에 붙은 인용을 바꿔 보세요. 파일명과 인용문 유무를 검사한 뒤, 미리 작성한 검토 의견과 비교합니다.",
    answer:
      "React Hooks는 함수 컴포넌트나 커스텀 Hook의 최상위에서 호출합니다.",
    options: ["일치", "다른 파일", "빈 인용", "무관한 내용"],
    rule: "Hook은 함수 컴포넌트나 커스텀 Hook의 최상위에서 호출하세요.",
    other: "기본 테마는 파란색입니다.",
    empty: "인용문 없음",
    check: "자동 검사",
    results: ["통과", "실패"],
    review: "사람의 검토",
    notes: [
      "인용문에서 호출 위치와 조건을 모두 확인할 수 있습니다.",
      "문장은 맞지만 예상한 파일은 docs/hooks.mdx입니다. 출처를 다시 확인하세요.",
      "파일명만으로는 답변의 근거를 확인할 수 없습니다.",
      "파일명은 맞고 인용문도 있어 검사를 통과했습니다. 하지만 테마 색상은 Hook 호출 위치를 설명하지 않습니다.",
    ],
    label: "인용 사례 선택",
    source: "합성 예시 · 실험 코드와 재현 방법",
  },
  ja: {
    title: "引用元が正しければ、回答を信頼できますか？",
    task: "AIの回答を固定して、引用だけを変えてみてください。ファイル名と引用文の有無を調べる自動判定と、事前に書いたレビューを比較できます。",
    answer:
      "React Hooks は関数コンポーネントかカスタムフックのトップレベルで呼び出します。",
    options: ["一致", "別のファイル", "引用なし", "無関係な内容"],
    rule: "フックは関数コンポーネントまたはカスタムフックのトップレベルで呼び出してください。",
    other: "既定のテーマは青です。",
    empty: "引用文なし",
    check: "自動判定",
    results: ["合格", "不合格"],
    review: "人による確認",
    notes: [
      "引用文から呼び出す場所と条件の両方が確認できます。",
      "説明は合っていますが、想定した出典は docs/hooks.mdx です。参照先を確認します。",
      "ファイル名だけでは回答の根拠を確認できません。",
      "ファイル名が一致し、引用文もあるため検査を通りました。ただし、配色の説明はフックの呼び出し位置の根拠にはなりません。",
    ],
    label: "引用の例を選択",
    source: "模擬データ · コードと再現手順",
  },
  en: {
    title: "Right file. Right evidence?",
    task: "Keep the AI answer fixed and switch the citation. Compare a filename and excerpt check with a prewritten human review.",
    answer:
      "Call React Hooks at the top level of a function component or a custom Hook.",
    options: ["Match", "Wrong file", "Empty quote", "Off topic"],
    rule: "Always call Hooks at the top level of a function component or custom Hook.",
    other: "The default theme is blue.",
    empty: "No excerpt",
    check: "Automated check",
    results: ["Pass", "Fail"],
    review: "Human review",
    notes: [
      "The quote supports both where and when to call a Hook.",
      "The rule is relevant, but the expected source is docs/hooks.mdx. Verify the reference.",
      "A filename alone gives the reader no evidence for the claim.",
      "The filename matches and the quote contains text. The check passes, even though a theme color tells us nothing about Hooks.",
    ],
    label: "Choose a citation",
    source: "Synthetic examples · Code and replay instructions",
  },
} as const;

export function CitationLab({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [index, setIndex] = useState(3);
  const filename = index === 1 ? "docs/router.mdx" : "docs/hooks.mdx";
  const excerpt = index === 2 ? "" : index === 3 ? t.other : t.rule;
  const pass = filename === "docs/hooks.mdx" && excerpt.trim().length > 0;
  const Icon = pass ? Check : X;
  return (
    <section
      id="citation-lab"
      className="citation-lab"
      aria-labelledby="lab-title"
    >
      <div className="lab-eyebrow">RAG / EVALUATION LAB</div>
      <h2 id="lab-title">{t.title}</h2>
      <p>{t.task}</p>
      <div className="lab-choices" role="group" aria-label={t.label}>
        {t.options.map((option, i) => (
          <button
            type="button"
            key={option}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            <span>0{i + 1}</span> {option}
          </button>
        ))}
      </div>
      <div className="lab-result" aria-live="polite" aria-atomic="true">
        <div className="lab-quote">
          <strong>AI</strong>
          <p>{t.answer}</p>
          <div>
            <FileText size={15} aria-hidden="true" />
            {filename}
          </div>
          <blockquote>{excerpt || t.empty}</blockquote>
        </div>
        <div className="lab-verdict">
          <div>
            {t.check}
            <b data-pass={pass}>
              <Icon size={16} aria-hidden="true" />
              {t.results[pass ? 0 : 1]}
            </b>
          </div>
          <strong>{t.review}</strong>
          <p>{t.notes[index]}</p>
        </div>
      </div>
      <a href="https://github.com/arlequins/arlequins/blob/main/evaluation.md">
        {t.source} ↗
      </a>
    </section>
  );
}
