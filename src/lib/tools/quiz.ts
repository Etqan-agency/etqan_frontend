/** Scoring for the "website, app or custom system?" quiz. Labels live in the i18n copy; only the weights are here. */
export type QuizResult = "website" | "app" | "software";

type Score = Partial<Record<QuizResult, number>>;

/** SCORES[question][option] = points added to each result. Order matches `tools.quiz.questions`. */
export const SCORES: Score[][] = [
  [{ website: 3 }, { website: 3, app: 1 }, { app: 3 }, { software: 3 }],
  [{ website: 2 }, { app: 1, website: 1 }, { software: 3 }, { app: 1, software: 1 }],
  [{ website: 2 }, { website: 1, app: 1 }, { app: 2 }, { software: 2 }],
  [{ app: 3 }, { app: 1, website: 1 }, { website: 2 }],
  [{ software: 3 }, { software: 1, website: 1 }, { website: 1, app: 1 }],
  [{ website: 2 }, { app: 2 }, { software: 2 }],
];

/** Highest score wins; ties go to the cheaper, simpler option (website, then app). */
export function recommend(answers: (number | undefined)[]): QuizResult {
  const total: Record<QuizResult, number> = { website: 0, app: 0, software: 0 };
  answers.forEach((a, q) => {
    if (a === undefined) return;
    const s = SCORES[q]?.[a];
    if (!s) return;
    (Object.keys(s) as QuizResult[]).forEach((k) => (total[k] += s[k] ?? 0));
  });
  return (["website", "app", "software"] as QuizResult[]).reduce((best, k) => (total[k] > total[best] ? k : best), "website" as QuizResult);
}
