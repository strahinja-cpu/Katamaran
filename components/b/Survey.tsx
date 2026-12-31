"use client";

import { SurveyForm } from "@/components/shared/SurveyForm";
import { useSurvey } from "@/components/shared/SurveyState";
import { b } from "@/content/b";
import { formUi } from "@/content/ui";
import { LocalLink, PageTitle, useLocale } from "@/lib/locale";
import page from "./Page.module.css";
import styles from "./Survey.module.css";

export function Survey() {
  const { t } = useLocale();
  const { phase } = useSurvey();
  return (
    <div className={`${styles.survey} ${page.light}`} data-phase={phase}>
      <PageTitle title={b.surveyTitle} />
      <header>
        <h1>{t(formUi.surveyTitle)}</h1>
        {phase === "start" ? <p>{t(formUi.surveyLead)}</p> : null}
      </header>
      <SurveyForm
        layout="focused"
        heading="h2"
        after={
          <p className={styles.after}>
            <LocalLink href="/concept-b" className={page.button}>
              {t(b.backToGuide)}
            </LocalLink>
            <LocalLink href="/concept-b/contact#updates" className={page.link}>
              {t(b.updatesAfter)}
            </LocalLink>
          </p>
        }
      />
    </div>
  );
}
