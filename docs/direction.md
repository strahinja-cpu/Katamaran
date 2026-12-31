# Direction

Two complete versions of one proposed voyage are built side by side. Neither has been chosen.

## Shared identity

An illustrated travel journal, drawn from the water. The recurring idea is the pair of lines a catamaran leaves behind: it draws the mark, links the opening of version A, traces the route on the chart and points down from the first button.

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#09243B` | masthead, open sea, type |
| Paper | `#F8F5EB` | land, reading ground |
| Turquoise | `#087B79` | river, links, wake |
| Sea glass | `#72D8CB` | action on dark ground |
| Gold | `#C6A15D` | the current place only |

Brygada 1918 (a revived Polish book face with full č ć š ž đ) carries headlines and stories. Commissioner carries controls and short text. No labels in capitals, no cards, no pills, no glass, one kind of button.

## Version A, `/concept-a`

One page that behaves like a chart table. The boat waits through the introduction, then its position is a pure function of scroll (`lib/route.ts`, `voyageAt`). The strongest moment is the delta: the text column gives way and the sea takes the whole width.

## Version B, `/concept-b`

An independent travel magazine with ordinary pages, a navy masthead and wide picture crops. What is open on the map is kept in the address (`?place=`, `?stop=`, `?part=`).

## What to keep if one version is dropped

`content/`, `lib/`, `config/` and `components/shared/` serve both. Each version's own work is in `components/a` or `components/b`.
