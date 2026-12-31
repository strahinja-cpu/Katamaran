"use client";

import { SurveyProvider } from "@/components/shared/SurveyState";
import { a } from "@/content/a";
import { site } from "@/content/site";
import { PageTitle, useLocale } from "@/lib/locale";
import { Afterwards } from "./Afterwards";
import { Header } from "./Header";
import { Intro } from "./Intro";
import { Voyage } from "./Voyage";

export function VersionA() {
  const { t } = useLocale();
  return (
    <SurveyProvider>
      <PageTitle title={a.metaTitle} />
      <a className="skipLink" href="#survey">
        {t(site.skipSurvey)}
      </a>
      <Header />
      <main>
        <Intro />
        <Voyage />
        <Afterwards />
      </main>
    </SurveyProvider>
  );
}
