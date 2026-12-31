import type { Metadata } from "next";
import { headers } from "next/headers";
import type { T } from "./types";

/** Page metadata in the language the address asks for. */
export async function pageMeta(title: T, description: T): Promise<Metadata> {
  const lang = (await headers()).get("x-site-lang") === "sr" ? "sr" : "en";
  return { title: title[lang], description: description[lang] };
}
