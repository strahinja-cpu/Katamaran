"use client";

import { contact } from "@/config/contact";
import { contactUi } from "@/content/ui";
import { useLocale } from "@/lib/locale";

export const activeSocial = contact.social.filter((s) => s.url);
const ready = Boolean(contact.email || contact.phone || activeSocial.length > 0);

/** Shows only confirmed details from config/contact.ts. */
export function ContactDetails({ className }: { className?: string }) {
  const { t } = useLocale();
  if (!ready) return <p className={className}>{t(contactUi.pending)}</p>;
  return (
    <ul className={className}>
      {contact.email ? (
        <li>
          {t(contactUi.email)}: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
      ) : null}
      {contact.phone ? (
        <li>
          {t(contactUi.phone)}:{" "}
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
        </li>
      ) : null}
      {activeSocial.map((s) => (
        <li key={s.name}>
          <a href={s.url ?? undefined} rel="noopener">
            {s.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
