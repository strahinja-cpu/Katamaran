import raw from "@/content/generated/survey.json";
import { places, stages } from "./places";
import type { T } from "./types";

export type Option = T & { id: string; group?: string };
export type Question = {
  step: number;
  id: string;
  type: "one" | "many" | "text";
  label: T;
  required: boolean;
  options?: Option[];
  exclusive?: string[];
  limit?: number;
  when?: { id: string; in: string[] };
  source?: string;
  note?: T;
  maxLength?: number;
};
export type Answers = Record<string, string | string[]>;

export const intro = raw.intro as T;
export const summary = raw.summary as T;
export const steps = raw.steps as (T & { id: number })[];

/** Questions about places take their options from the catalogue, so the two never drift apart. */
export const questions: Question[] = (raw.questions as unknown as Question[]).map((q) => {
  if (!q.source) return q;
  const flag = q.source.endsWith("surveyVisit") ? "surveyVisit" : "surveyFilm";
  const fromCatalogue = places
    .filter((p) => p[flag])
    .map((p) => ({ id: p.id, en: p.name.en, sr: p.name.sr, group: p.stage }));
  return { ...q, options: [...fromCatalogue, ...(q.options ?? [])] };
});
export const groups = stages;

const has = (value: string | string[] | undefined, wanted: string[]) =>
  Array.isArray(value) ? value.some((v) => wanted.includes(v)) : wanted.includes(value ?? "");

export function isShown(q: Question, answers: Answers): boolean {
  if (!q.when) return true;
  const parent = questions.find((p) => p.id === q.when?.id);
  return (!parent || isShown(parent, answers)) && has(answers[q.when.id], q.when.in);
}

/** Removes answers to questions that no longer apply after an earlier answer changed. */
export function prune(answers: Answers): Answers {
  const next: Answers = {};
  for (const q of questions) {
    if (answers[q.id] !== undefined && isShown(q, answers)) next[q.id] = answers[q.id];
  }
  return next;
}

export function choose(answers: Answers, q: Question, id: string): Answers {
  if (q.type !== "many") return prune({ ...answers, [q.id]: id });
  const now = (answers[q.id] as string[] | undefined) ?? [];
  const alone = q.exclusive ?? [];
  let next: string[];
  if (now.includes(id)) next = now.filter((v) => v !== id);
  else if (alone.includes(id)) next = [id];
  else {
    const kept = now.filter((v) => !alone.includes(v));
    if (q.limit && kept.length >= q.limit) return answers;
    next = [...kept, id];
  }
  const all = { ...answers };
  if (next.length > 0) all[q.id] = next;
  else delete all[q.id];
  return prune(all);
}

export function setText(answers: Answers, q: Question, value: string): Answers {
  const next = { ...answers, [q.id]: value.slice(0, q.maxLength ?? 500) };
  if (!value) delete next[q.id];
  return next;
}

/** True when a further option cannot be picked because the limit is reached. */
export function isFull(answers: Answers, q: Question, id: string) {
  if (!q.limit || q.exclusive?.includes(id)) return false;
  const now = ((answers[q.id] as string[] | undefined) ?? []).filter(
    (v) => !q.exclusive?.includes(v),
  );
  return now.length >= q.limit && !now.includes(id);
}

export function missing(step: number, answers: Answers): Question[] {
  return questions.filter(
    (q) => q.step === step && q.required && isShown(q, answers) && !answers[q.id]?.length,
  );
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(value.trim());
}
