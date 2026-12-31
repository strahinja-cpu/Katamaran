/**
 * The one place to add confirmed contact details.
 * Leave a value as null until the owner has confirmed it. Null entries are never rendered as links.
 */
export const contact: {
  email: string | null;
  phone: string | null;
  social: { name: string; url: string | null }[];
} = {
  email: null,
  phone: null,
  social: [
    { name: "Instagram", url: null },
    { name: "Facebook", url: null },
    { name: "YouTube", url: null },
  ],
};
