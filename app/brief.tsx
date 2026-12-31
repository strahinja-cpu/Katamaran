"use client";

import { useState, type FormEvent } from "react";
import styles from "./brief.module.css";

const fields = [
  ["Name and offer", "Your brand and what it offers"],
  ["Primary visitor", "Who is the site for?"],
  ["Most important action", "What should they do first?"],
  ["Proof you can show", "A photo, project or result"],
  ["Visual references", "A link or a detail you like"],
];

export default function Brief() {
  const [output, setOutput] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy prompt");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const notes = fields
      .map(([label]) => {
        const text = String(values.get(label) || "").trim();
        return text ? `- ${label} — ${text}` : "";
      })
      .filter(Boolean);
    setOutput(
      [
        "/site-directions",
        "",
        ...notes,
        "",
        "Use only confirmed facts. Show me two different homepage previews on phone and desktop. Recommend one, then wait for my choice.",
      ].join("\n"),
    );
    setCopyLabel("Copy prompt");
    requestAnimationFrame(() => document.querySelector<HTMLTextAreaElement>("#prompt")?.focus());
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopyLabel("Copied");
    } catch {
      document.querySelector<HTMLTextAreaElement>("#prompt")?.select();
      setCopyLabel("Select and copy the text above");
    }
  }

  return (
    <main className={styles.sheet}>
      <header className={styles.top}>
        <span>
          <i aria-hidden="true" />
          Project notebook
        </span>
        <span>Website / 01</span>
      </header>
      <div className={styles.grid}>
        <section className={styles.intro}>
          <h1>
            The website <br />
            <em>brief.</em>
          </h1>
          <p>
            Give Claude a clear audience, an offer and one reason to act. Then compare two homepage
            designs.
          </p>
          <p className={styles.caption}>
            This draft stays in your browser tab. Copy it before you close the page.
          </p>
        </section>
        <section aria-label="Brief editor">
          <form hidden={!!output} onSubmit={prepare} method="post" autoComplete="off">
            {fields.map(([label, hint], i) => (
              <label className={styles.field} key={label}>
                <span className={styles.num}>0{i + 1}</span>
                <span>
                  {label}
                  {i > 2 && <small>Optional</small>}
                </span>
                <input
                  aria-label={label}
                  name={label}
                  placeholder={hint}
                  required={i < 3}
                  pattern={i < 3 ? ".*\\S.*" : undefined}
                />
              </label>
            ))}
            <button type="submit">
              Prepare prompt{" "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 15L15 3M4 3H15V14" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </form>
          {output && (
            <div>
              <label htmlFor="prompt">Paste this into Claude Code</label>
              <textarea
                id="prompt"
                value={output}
                readOnly
                onFocus={(e) => e.currentTarget.select()}
              />
              <div className={styles.actions}>
                <button type="button" onClick={copy} aria-live="polite">
                  {copyLabel}
                </button>
                <button
                  type="button"
                  className={styles.edit}
                  onClick={() => {
                    setOutput("");
                    requestAnimationFrame(() =>
                      document.querySelector<HTMLInputElement>("form input")?.focus(),
                    );
                  }}
                >
                  Edit brief
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
