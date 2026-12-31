"use client";

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { formUi } from "@/content/ui";
import { useLocale } from "@/lib/locale";
import {
  choose,
  groups,
  intro,
  isFull,
  isShown,
  missing,
  type Option,
  type Question,
  questions,
  setText,
  steps,
  summary,
} from "@/lib/survey";
import styles from "./SurveyForm.module.css";
import { useSurvey } from "./SurveyState";

/**
 * The five-step survey. Layout differs between the two versions through `layout`; questions,
 * branching and validation are the same.
 */
export function SurveyForm({
  layout,
  heading,
  after,
}: {
  layout: "wide" | "focused";
  heading: "h2" | "h3";
  after?: ReactNode;
}) {
  const { t } = useLocale();
  const { answers, setAnswers, step, setStep, phase, setPhase } = useSurvey();
  const [errors, setErrors] = useState<string[]>([]);
  const top = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const H = heading;
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    top.current?.scrollIntoView({ block: "start", behavior: "instant" });
    title.current?.focus({ preventScroll: true });
  }, [step, phase]);

  const go = (nextPhase: typeof phase, nextStep = step) => {
    moved.current = true;
    setErrors([]);
    setPhase(nextPhase);
    setStep(nextStep);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const open = missing(step, answers);
    if (open.length > 0) {
      setErrors(open.map((q) => q.id));
      const first = document.querySelector<HTMLElement>(
        `[data-question="${open[0].id}"] :is(input, select, textarea)`,
      );
      first?.focus({ preventScroll: true });
      first?.closest("fieldset")?.scrollIntoView({ block: "start" });
      return;
    }
    if (step < steps.length) go("steps", step + 1);
    else go("done");
  };

  if (phase === "start") {
    return (
      <div className={styles.start} data-layout={layout} ref={top}>
        <div>
          <p>{t(intro)}</p>
          <p>{t(summary)}</p>
        </div>
        <div>
          <p className={styles.notice}>{t(formUi.notice)}</p>
          <button type="button" className={styles.primary} onClick={() => go("steps")}>
            {t(Object.keys(answers).length > 0 ? formUi.resume : site.survey)}
          </button>
        </div>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className={styles.done} data-layout={layout} ref={top}>
        <H ref={title} tabIndex={-1} className={styles.stepTitle}>
          {t(formUi.doneTitle)}
        </H>
        <p>{t(formUi.doneText)}</p>
        <p className={styles.notice} role="status">
          {t(formUi.noticeDone)}
        </p>
        <details className={styles.review}>
          <summary>{t(formUi.yourAnswers)}</summary>
          <dl>
            {questions
              .filter((q) => isShown(q, answers) && answers[q.id]?.length)
              .map((q) => (
                <div key={q.id}>
                  <dt>{t(q.label)}</dt>
                  <dd>{readable(q, answers[q.id], t)}</dd>
                </div>
              ))}
          </dl>
        </details>
        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={() => go("steps", 1)}>
            {t(formUi.change)}
          </button>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => {
              setAnswers({});
              go("start", 1);
            }}
          >
            {t(formUi.restart)}
          </button>
        </div>
        {after}
      </div>
    );
  }

  const current = steps[step - 1];
  return (
    <form className={styles.form} data-layout={layout} onSubmit={submit} noValidate>
      <div ref={top} className={styles.head}>
        <p className={styles.count}>
          {t(formUi.step)} {step} {t(site.stopOf)} {steps.length}
        </p>
        <H ref={title} tabIndex={-1} className={styles.stepTitle}>
          {t(current)}
        </H>
        <div className={styles.meter} aria-hidden="true">
          {steps.map((s) => (
            <span key={s.id} data-on={s.id <= step || undefined} />
          ))}
        </div>
      </div>
      <div className={styles.questions}>
        {questions
          .filter((q) => q.step === step && isShown(q, answers))
          .map((q) => (
            <Field
              key={q.id}
              q={q}
              value={answers[q.id]}
              error={errors.includes(q.id) && !answers[q.id]?.length}
              full={(id) => isFull(answers, q, id)}
              onChoose={(id) => setAnswers((now) => choose(now, q, id))}
              onText={(text) => setAnswers((now) => setText(now, q, text))}
            />
          ))}
      </div>
      <div className={styles.actions}>
        <button type="submit" className={styles.primary}>
          {t(step === steps.length ? formUi.finish : formUi.next)}
        </button>
        <button
          type="button"
          className={styles.secondary}
          onClick={() => (step === 1 ? go("start") : go("steps", step - 1))}
        >
          {t(formUi.back)}
        </button>
        <p className={styles.small}>{t(formUi.notice)}</p>
      </div>
    </form>
  );
}

function readable(q: Question, value: string | string[], t: (copy: Option) => string) {
  if (q.type === "text") return value;
  const ids = Array.isArray(value) ? value : [value];
  return ids
    .map((id) => q.options?.find((o) => o.id === id))
    .filter((o): o is Option => Boolean(o))
    .map((o) => t(o))
    .join(", ");
}

function Field({
  q,
  value,
  error,
  full,
  onChoose,
  onText,
}: {
  q: Question;
  value: string | string[] | undefined;
  error: boolean;
  full: (id: string) => boolean;
  onChoose: (id: string) => void;
  onText: (text: string) => void;
}) {
  const { t } = useLocale();
  const id = `q-${q.id}`;
  const count = Array.isArray(value) ? value.filter((v) => !q.exclusive?.includes(v)).length : 0;
  const hint = [q.note ? `${id}-note` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  const label = (
    <>
      {t(q.label)}
      {q.required ? null : <span className={styles.optional}> ({t(formUi.optional)})</span>}
    </>
  );
  const notes = (
    <>
      {q.note ? (
        <p id={`${id}-note`} className={styles.note}>
          {t(q.note)}
        </p>
      ) : null}
      {q.type === "many" && !q.limit ? <p className={styles.note}>{t(formUi.many)}</p> : null}
      {q.limit ? (
        <p className={styles.note} aria-live="polite">
          {count} / {q.limit} {t(formUi.chosen)}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {t(q.type === "many" ? formUi.needMany : formUi.needOne)}
        </p>
      ) : null}
    </>
  );

  if (q.type === "text") {
    const text = typeof value === "string" ? value : "";
    return (
      <div className={styles.question} data-question={q.id}>
        <div>
          <label htmlFor={id} className={styles.legend}>
            {label}
          </label>
          {notes}
        </div>
        <div>
          <textarea
            id={id}
            rows={5}
            maxLength={q.maxLength}
            value={text}
            autoComplete="off"
            onChange={(e) => onText(e.target.value)}
          />
          <p className={styles.note}>
            {(q.maxLength ?? 500) - text.length} {t(formUi.left)}
          </p>
        </div>
      </div>
    );
  }

  const options = q.options ?? [];
  const groupIds = [...new Set(options.map((o) => o.group ?? ""))];

  if (q.type === "one" && options.length > 20) {
    return (
      <div className={styles.question} data-question={q.id}>
        <div>
          <label htmlFor={id} className={styles.legend}>
            {label}
          </label>
          {notes}
        </div>
        <div>
          <select
            id={id}
            value={typeof value === "string" ? value : ""}
            onChange={(e) => onChoose(e.target.value)}
            aria-describedby={hint || undefined}
          >
            <option value="">{t(formUi.select)}</option>
            {groupIds.map((g) =>
              g ? (
                <optgroup key={g} label={t(groups[g])}>
                  {options
                    .filter((o) => o.group === g)
                    .map((o) => (
                      <option key={o.id} value={o.id}>
                        {t(o)}
                      </option>
                    ))}
                </optgroup>
              ) : (
                options
                  .filter((o) => !o.group)
                  .map((o) => (
                    <option key={o.id} value={o.id}>
                      {t(o)}
                    </option>
                  ))
              ),
            )}
          </select>
        </div>
      </div>
    );
  }

  const type = q.type === "one" ? "radio" : "checkbox";
  const picked = Array.isArray(value) ? value : value ? [value] : [];
  const row = (o: Option) => (
    <label key={o.id} className={styles.option} data-off={full(o.id) || undefined}>
      <input
        type={type}
        name={id}
        value={o.id}
        checked={picked.includes(o.id)}
        aria-disabled={full(o.id) || undefined}
        aria-invalid={error || undefined}
        onChange={() => onChoose(o.id)}
      />
      <span>{t(o)}</span>
    </label>
  );
  return (
    <fieldset className={styles.question} data-question={q.id} aria-describedby={hint || undefined}>
      <legend className="visuallyHidden">{t(q.label)}</legend>
      <div>
        <p className={styles.legend} aria-hidden="true">
          {label}
        </p>
        {notes}
      </div>
      <div>
        {groupIds.map((g) => (
          <div key={g || "rest"} className={styles.group}>
            {g ? <p className={styles.groupName}>{t(groups[g])}</p> : null}
            <div className={styles.options} data-long={options.length > 6 || undefined}>
              {options.filter((o) => (o.group ?? "") === g).map(row)}
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
