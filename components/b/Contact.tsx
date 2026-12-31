"use client";

import { ContactDetails } from "@/components/shared/Contact";
import { UpdatesForm } from "@/components/shared/UpdatesForm";
import { b } from "@/content/b";
import { site } from "@/content/site";
import { contactUi, dataNotes, formUi } from "@/content/ui";
import { LocalLink, PageTitle, useLocale } from "@/lib/locale";
import styles from "./Contact.module.css";
import page from "./Page.module.css";

export function Contact() {
  const { t } = useLocale();
  return (
    <>
      <PageTitle title={b.contactTitle} />
      <header className={page.head} data-keep="head">
        <h1>{t(b.contactHead)}</h1>
        <ContactDetails />
      </header>
      <div className={styles.grid}>
        <section data-keep="status" className={styles.status}>
          <h2>{t(contactUi.statusTitle)}</h2>
          <p>{t(contactUi.status)}</p>
          <LocalLink href="/concept-b/survey" className={`${page.button} ${page.onDark}`}>
            {t(site.survey)}
          </LocalLink>
        </section>
        <section id="updates" data-keep="updates" className={page.light}>
          <h2>{t(formUi.updatesTitle)}</h2>
          <p>{t(formUi.updatesText)}</p>
          <UpdatesForm />
          <LocalLink href="/concept-b/preview-data" className={page.link}>
            {t(contactUi.dataTitle)}
          </LocalLink>
        </section>
      </div>
    </>
  );
}

export function Data() {
  const { t } = useLocale();
  return (
    <>
      <PageTitle title={b.dataTitle} />
      <header className={page.head} data-keep="head">
        <h1>{t(contactUi.dataTitle)}</h1>
      </header>
      <dl className={styles.data}>
        {dataNotes.map((n) => (
          <div key={n.title.en} data-keep={n.title.en}>
            <dt>{t(n.title)}</dt>
            <dd>{t(n.text)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
