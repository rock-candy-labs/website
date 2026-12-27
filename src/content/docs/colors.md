---
title: Colors and marks
group: Reference
order: 4
lead: Themes, colors and the marks that say where things stand.
related: [keys, files]
---

## Marks

The mark and the word next to it always say the same, so you never depend on the color.

| Mark | What it means |
|---|---|
| `○` | Knowledge not built. |
| `◐` | Knowledge outdated. |
| `●` | Knowledge current. |
| `»` | An agent is working. |
| `?` | An agent waits for you. |
| `!` | Commits not pushed. |
| `✓` | Pushed, or an analysis is ready. |

A color on a state means it needs you, except the green of what is done.

## Choose a theme

The themes are `candy`, the default, `forest`, `mono` and `ocean`. To see them in your terminal, run `rock-candy theme`. To choose one:

```sh
rock-candy theme ocean
```

## Change one color

Use a code from 0 to 255 or `#rrggbb`. Add `light` or `dark` to change it only for that kind of terminal:

```sh
rock-candy theme accent "#7aa2f7" dark
```

| Color | Where it shows |
|---|---|
| `accent` | The bar of the selected row and the border of its panel. |
| `muted` | Secondary text. |
| `line` | Borders of the other panels. |
| `selection` | Background of the selected row. |
| `waiting` | An agent waiting for you. |
| `warning` | Outdated, or not pushed. |
| `error` | Errors. |
| `done` | Pushed or finished. |

The choice stays on this machine, and the logo keeps its own colors. Set `NO_COLOR=1` to turn colors off.

Up to v0.1.0, `muted`, `waiting`, `warning`, `error` and `done` were `soft`, `yellow`, `orange`, `red` and `green`. The old names still work.
