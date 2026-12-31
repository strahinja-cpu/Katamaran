# Website brief

The full working brief is `BUILD.md`. This page records what is confirmed, what is open and where the material comes from.

## Confirmed

- Explorer Adventure Club. English tagline: One Journey. Many Cultures. Endless Discoveries.
- A proposed voyage by motor catamaran, two hulls and no sails, for up to ten guests.
- Belgrade to Greece or Greece to Belgrade, an estimated 20–21 days each way, subject to change.
- Danube, Black Sea, Turkish Straits, Aegean.
- The purpose is to test interest. Bookings are not open. The main action is the survey.
- English by default, Serbian in Latin script throughout.

## Open, to be confirmed by the owner before public use

- The vessel, its cabins and facilities, and who would operate it
- The Greek harbour, the actual stops, permits and dates
- Email, phone and social links (`config/contact.ts`, all empty and therefore hidden)
- Name of the organiser, privacy notice, where answers would be stored and for how long
- Whether the 38 places and their type (visit, view, land trip, film only) are still right
- Serbian wording, read by a native speaker from the club
- Historical details in the five stories, checked against the sources linked on each story
- Permission to use the three supplied illustrations in public
- Health, age and safety conditions, which the site says are not set

## Forms

Survey answers and email addresses live in the memory of the open tab. There is no network code behind either form, no storage and no analytics.

## Material and rights

| Material | Origin | Rights |
| --- | --- | --- |
| `golubac.png`, `paluba.png`, `grcka.png` | supplied by the owner, untouched, web copies in `public/art` | to be confirmed by the owner |
| Painted chart, seven place scenes, water, catamaran from above, logo | made for this project by `tools/art` and as SVG | project |
| Coastlines, rivers and lakes under the chart | [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) | public domain |
| Relief under the chart | [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), from SRTM, GMTED2010, ETOPO1 and EU-DEM | open data, [attribution required](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) if published |
| Brygada 1918, Commissioner | Google Fonts, stored in `app/fonts` with their licences | SIL Open Font License 1.1 |

The chart is a picture. It is not to scale and is no use for navigation.

## Commands

- `npm run build:content` rebuilds `content/generated` from the supplied JSON files
- `npm run review:shots` renews the two pictures on the comparison page
- `npm test` checks the production build, so run `npm run build` first
