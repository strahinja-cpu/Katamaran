import { expect, test } from "@playwright/test";
import { a } from "../content/a";
import { b } from "../content/b";
import { site } from "../content/site";
import { stopExtras } from "../content/stops";
import { stories } from "../content/stories";
import { benefits, faq } from "../content/trip";
import { formUi, mapUi } from "../content/ui";
import { placeById, places, searchPlaces, stops, stopsFor } from "../lib/places";
import { ANCHORS, headingAt, LENGTH, pointAt, voyageAt } from "../lib/route";
import {
  type Answers,
  choose,
  isFull,
  isShown,
  missing,
  questions,
  setText,
  validEmail,
} from "../lib/survey";

const q = (id: string) => {
  const found = questions.find((x) => x.id === id);
  if (!found) throw new Error(`no question ${id}`);
  return found;
};
const ids = (query: string) => searchPlaces(query).map((p) => p.id);

test.describe("places", () => {
  test("all 38 are present and Hilandar is a film subject only", () => {
    expect(places).toHaveLength(38);
    const hilandar = placeById.get("hilandar");
    expect(hilandar?.kind).toBe("story");
    expect(hilandar?.surveyVisit).toBe(false);
    expect(hilandar?.surveyFilm).toBe(true);
  });
  test("Serbian search works with and without diacritics", () => {
    for (const query of ["Đerdap", "Djerdap", "Derdap", "Djer", "đer", "der"]) {
      expect(ids(query), query).toContain("iron-gates");
    }
    expect(ids("Vinca")).toEqual(ids("Vinča"));
    expect(ids("canakkale")).toContain("dardanelles");
    expect(ids("solun")).toEqual(["thessaloniki"]);
    expect(ids("zzzz")).toEqual([]);
    expect(ids("  ")).toHaveLength(38);
  });
});

test.describe("voyage", () => {
  const marks = stops.map((s, i) => ({ y: 1000 + i * 900, d: ANCHORS[s.id] }));
  test("reaches every anchor exactly, in both directions", () => {
    for (const m of marks) expect(voyageAt(marks, m.y).d).toBeCloseTo(m.d, 6);
    const back = stopsFor("gr-bg").map((s, i) => ({ y: 1000 + i * 900, d: ANCHORS[s.id] }));
    for (const m of back) expect(voyageAt(back, m.y).d).toBeCloseTo(m.d, 6);
    expect(back[0].d).toBeGreaterThan(back[8].d);
  });
  test("clamps at the ends and only moves forward between stops", () => {
    expect(voyageAt(marks, 0).d).toBe(marks[0].d);
    expect(voyageAt(marks, 1e6).d).toBe(marks[8].d);
    let last = -1;
    for (let y = 900; y < 9000; y += 7) {
      const { d } = voyageAt(marks, y);
      expect(d).toBeGreaterThanOrEqual(last);
      last = d;
    }
  });
  test("the boat points along the water and turns round for the return", () => {
    const middle = LENGTH * 0.3;
    const turn = Math.abs(headingAt(middle, "bg-gr") - headingAt(middle, "gr-bg")) % 360;
    expect(turn).toBeCloseTo(180, 0);
    expect(pointAt(-5)).toEqual(pointAt(0));
  });
});

test.describe("survey", () => {
  test("shows a branch only when it applies and forgets it when it no longer does", () => {
    let x: Answers = {};
    expect(isShown(q("cabin"), x)).toBe(false);
    x = choose(x, q("party"), "solo");
    x = choose(x, q("cabin"), "conditional");
    x = choose(x, q("cabin_terms"), "meet");
    expect(isShown(q("cabin_terms"), x)).toBe(true);
    x = choose(x, q("party"), "partner");
    expect(x.cabin).toBeUndefined();
    expect(x.cabin_terms).toBeUndefined();
  });
  test("keeps to the limit and lets an exclusive answer replace the rest", () => {
    let x: Answers = {};
    for (const id of ["history", "scenery", "swim", "rest"]) x = choose(x, q("experiences"), id);
    expect(x.experiences).toEqual(["history", "scenery", "swim"]);
    expect(isFull(x, q("experiences"), "rest")).toBe(true);
    x = choose(x, q("experiences"), "none");
    expect(x.experiences).toEqual(["none"]);
    x = choose(x, q("experiences"), "rest");
    expect(x.experiences).toEqual(["rest"]);
  });
  test("visit and film lists respect their own flags and there is no price test", () => {
    const visit = q("visits").options?.map((o) => o.id) ?? [];
    const film = q("film").options?.map((o) => o.id) ?? [];
    expect(visit).not.toContain("hilandar");
    expect(film).toContain("hilandar");
    for (const p of places) {
      expect(visit.includes(p.id)).toBe(p.surveyVisit);
      expect(film.includes(p.id)).toBe(p.surveyFilm);
    }
    expect(questions.map((x) => x.id)).not.toContain("price");
  });
  test("optional questions never block and the comment is cut at 500", () => {
    const open = [1, 2, 3, 4, 5].flatMap((s) => missing(s, {}).map((x) => x.id));
    expect(open).not.toContain("age");
    expect(open).not.toContain("comment");
    const x = setText({}, q("comment"), "a".repeat(600));
    expect(x.comment).toHaveLength(500);
  });
  test("email check", () => {
    for (const ok of ["name@example.com", "a.b+c@mail.example.co.uk"]) {
      expect(validEmail(ok), ok).toBe(true);
    }
    for (const bad of [
      "",
      "name",
      "name@",
      "@example.com",
      "a b@example.com",
      "a@example",
      "a@b..com",
    ]) {
      expect(validEmail(bad), bad).toBe(false);
    }
  });
});

test("every string has both languages", () => {
  const walk = (value: unknown, path: string) => {
    if (!value || typeof value !== "object") return;
    const pair = value as { en?: unknown; sr?: unknown };
    if (typeof pair.en === "string") {
      expect(typeof pair.sr, path).toBe("string");
      expect((pair.sr as string).trim().length, path).toBeGreaterThan(0);
      return;
    }
    for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`);
  };
  walk(
    { a, b, site, stopExtras, stories, benefits, faq, formUi, mapUi, places, stops, questions },
    "content",
  );
});
