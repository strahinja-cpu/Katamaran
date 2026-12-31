"use client";

import { type FormEvent, useRef, useState } from "react";
import { formUi } from "@/content/ui";
import { useLocale } from "@/lib/locale";
import { validEmail } from "@/lib/survey";
import styles from "./UpdatesForm.module.css";

/** Checks the address and consent in the page. It has no network code by design. */
export function UpdatesForm() {
  const { t } = useLocale();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const emailField = useRef<HTMLInputElement>(null);
  const consentField = useRef<HTMLInputElement>(null);
  const emailBad = tried && !validEmail(email);
  const consentBad = tried && !consent;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!validEmail(email)) {
      setTried(true);
      emailField.current?.focus();
      return;
    }
    if (!consent) {
      setTried(true);
      consentField.current?.focus();
      return;
    }
    setEmail("");
    setConsent(false);
    setTried(false);
    setDone(true);
  };

  if (done) {
    return (
      <div className={styles.done} role="status">
        <p className={styles.doneTitle}>{t(formUi.updatesDone)}</p>
        <p>{t(formUi.updatesDoneText)}</p>
        <p className={styles.notice}>{t(formUi.noticeDone)}</p>
        <button type="button" onClick={() => setDone(false)}>
          {t(formUi.again)}
        </button>
      </div>
    );
  }
  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <p className={styles.notice}>{t(formUi.notice)}</p>
      <div>
        <label htmlFor="updates-email">{t(formUi.email)}</label>
        <input
          ref={emailField}
          id="updates-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={emailBad || undefined}
          aria-describedby={emailBad ? "updates-email-error" : undefined}
        />
        {emailBad ? (
          <p id="updates-email-error" className={styles.error} role="alert">
            {t(formUi.emailBad)}
          </p>
        ) : null}
      </div>
      <div>
        <label className={styles.consent}>
          <input
            ref={consentField}
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={consentBad || undefined}
            aria-describedby={consentBad ? "updates-consent-error" : undefined}
          />
          <span>{t(formUi.consent)}</span>
        </label>
        {consentBad ? (
          <p id="updates-consent-error" className={styles.error} role="alert">
            {t(formUi.consentBad)}
          </p>
        ) : null}
      </div>
      <button type="submit">{t(formUi.sign)}</button>
    </form>
  );
}
