"use client";

import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import type { Answers } from "@/lib/survey";

type Phase = "start" | "steps" | "done";
type State = {
  answers: Answers;
  setAnswers: (next: Answers | ((now: Answers) => Answers)) => void;
  step: number;
  setStep: (step: number) => void;
  phase: Phase;
  setPhase: (phase: Phase) => void;
};
const Ctx = createContext<State | null>(null);

/** Held in memory for as long as the tab is open. Nothing is stored or sent. */
export function SurveyProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(1);
  const [phase, setPhase] = useState<Phase>("start");
  const value = useMemo(
    () => ({ answers, setAnswers, step, setStep, phase, setPhase }),
    [answers, step, phase],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSurvey() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useSurvey needs SurveyProvider");
  return value;
}
