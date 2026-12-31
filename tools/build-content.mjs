// Turns the owner's JSON into what the browser may see. Designer notes stay behind.
// usage: node tools/build-content.mjs [geometry.json]
import { mkdir, readFile, writeFile } from "node:fs/promises";

const read = async (file) => JSON.parse(await readFile(file, "utf8"));
const [journey, places, survey] = await Promise.all(
  ["journey.json", "destinacije.json", "anketa.json"].map(read),
);
await mkdir("content/generated", { recursive: true });
const write = (name, data) =>
  writeFile(`content/generated/${name}.json`, `${JSON.stringify(data, null, 1)}\n`);

await write(
  "journey",
  journey.checkpoints.map(({ artDirection, ...rest }) => rest),
);
await write("places", {
  kinds: places.kinds,
  stages: places.stages,
  items: places.items.map(({ media, ...rest }) => ({ ...rest, media: media ?? null })),
});
await write("survey", {
  version: survey.version,
  intro: survey.intro,
  summary: survey.summary,
  steps: survey.steps,
  questions: survey.questions,
});
if (process.argv[2]) await write("chart", await read(process.argv[2]));
