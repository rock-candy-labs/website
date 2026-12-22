---
title: Colors and marks
group: Reference
order: 4
lead: Themes, colors and the marks that say where things stand.
draft: true
---

`rock-candy theme` lists the themes (candy, the default, forest, mono and ocean) and the colors they set. `rock-candy theme ocean` chooses one, and `rock-candy theme accent "#7aa2f7"` changes one color of it, as a 256-color code or `#rrggbb`; add `light` or `dark` to change it only for that kind of terminal. Themes leave the logo as it is. The choice stays on this machine. `NO_COLOR` turns colors off.

A color on a state means it needs you, except the green of what is done. The mark and the word always say the same:

| Mark | Meaning |
|---|---|
| `○` `◐` `●` | knowledge not built, outdated, current |
| `»` | an agent is working |
| `?` | an agent waits for you |
| `!` | commits not pushed |
| `✓` | pushed, or an analysis is ready |

The colors `muted`, `waiting`, `warning`, `error` and `done` were `soft`, `yellow`, `orange`, `red` and `green` up to v0.1.0. The old names still work.
