import journey from "@/content/generated/journey.json";
import data from "@/content/generated/places.json";
import type { Direction, T } from "./types";

export type Kind = "endpoint" | "visit" | "land" | "view" | "story" | "waypoint";
export type Place = {
  id: string;
  stage: string;
  name: T;
  kind: Kind;
  storyQuestion: T;
  surveyVisit: boolean;
  surveyFilm: boolean;
  media: string | null;
};
export type Stop = {
  id: string;
  region: string;
  topics: string[];
  place: T;
  title: T;
  highlight: T;
  reverse?: { title: T; highlight: T };
};

export const places = data.items as Place[];
export const kinds = data.kinds as Record<Kind, T>;
export const stages = data.stages as Record<string, T>;
export const stageIds = Object.keys(stages).sort();
export const stops = journey as Stop[];
export const placeById = new Map(places.map((p) => [p.id, p]));
export const stopByTopic = new Map(stops.flatMap((s) => s.topics.map((id) => [id, s] as const)));

/** The nine stops in travel order, with the wording written for that direction. */
export function stopsFor(direction: Direction): Stop[] {
  if (direction === "bg-gr") return stops;
  return stops.map((s) => (s.reverse ? { ...s, ...s.reverse } : s)).reverse();
}
export const stagesFor = (direction: Direction) =>
  direction === "bg-gr" ? stageIds : [...stageIds].reverse();

/** Folds case and diacritics. "đ" has no decomposition, so it is written out as "dj". */
export function fold(text: string) {
  return text
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
/** People also type đ as a bare "d", so both spellings are compared in their shortest form. */
const loose = (text: string) => fold(text).replace(/dj/g, "d");

const EXTRA: Record<string, string> = {
  "iron-gates": "gvozdena vrata djerdap djer",
  belgrade: "beograd kalemegdan",
  athos: "sveta gora mount athos",
  ouranoupoli: "uranupoli uranopolis",
  thessaloniki: "salonica solun",
  istanbul: "carigrad constantinople",
  dardanelles: "canakkale cannakale",
};
const index = places.map((p) => {
  const stop = stopByTopic.get(p.id);
  return loose(
    [
      p.name.en,
      p.name.sr,
      EXTRA[p.id] ?? "",
      kinds[p.kind].en,
      kinds[p.kind].sr,
      stop?.place.en,
      stop?.place.sr,
    ].join(" "),
  );
});
const names = places.map((p) => loose(`${p.name.en} ${p.name.sr} ${EXTRA[p.id] ?? ""}`));

/** Every word typed must start a word in the entry. Matches on the name come first. */
export function searchPlaces(query: string): Place[] {
  const words = loose(query).split(" ").filter(Boolean);
  if (words.length === 0) return places;
  const hit = (text: string) => words.every((w) => ` ${text}`.includes(` ${w}`));
  const byName = places.filter((_, i) => hit(names[i]));
  return byName.length > 0 ? byName : places.filter((_, i) => hit(index[i]));
}
