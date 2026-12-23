# Design

The site has one idea: **I build what you see, and everything behind it.**
The object on the first screen is a real page from TrendLama. Scrolling takes
it apart into its own pieces, and each piece turns around to show the code that
runs it. Then it closes and turns to the other projects.

The direction comes from a few references: near-black pages with one object lit
from the edges ([MetaLab](https://getdesign.md/design-md/metalab) and
[Raycast](https://getdesign.md/raycast/design-md) on getdesign.md), and
portfolios that say who and what in the first line (brittanychiang.com,
rauno.me).

## The one rule

**Red (`--accent`) is the dot of the logo.** It marks the main button, the
chosen project, the points on the page and the important line of code. Never use it for text or large
areas.

## Color

Set in `app/globals.css`, used through Tailwind names. Dark is the default.

| Name | Dark | Light | Use |
| --- | --- | --- | --- |
| `canvas` | `#0b0b0e` | `#ececef` | Page |
| `band` | `#15151a` | `#e2e2e6` | Services, fields, diagrams |
| `ink` | `#f3f2f0` | `#131316` | Text |
| `muted` | `#a3a2ab` | `#55555e` | Secondary text |
| `line` | `#2c2c34` | `#c9c9d0` | Borders |
| `accent` | `#dd224d` | `#dd224d` | See the rule above |

## Type

- **Archivo**: everything. Headings are semibold, slightly wide and tight
- **JetBrains Mono**: names inside the "How it works" diagrams

## Shape

8px for buttons and fields, 12px for pictures. No cards and no shadows on the
site: only the page in the scene has depth.

## The page that comes apart

- **Every label points at the thing it is about.** The price shows the code of
  the price. Nothing stands for something else
- `page3d/pieces.js` lists the pieces: where each one is on the screenshot, how
  far it comes out, and the code on its back. The code comes from the TrendLama
  repository. Leave lines out with …, but never invent any
- `page3d/model.js` builds them, `page3d/scene.js` has the lights and how the
  page stands at each moment of the scroll
- `Showcase.jsx` has the texts and when each one is shown
- `public/page.webp` is the screenshot (1440 by 900, at double size) and
  `public/page-empty.webp` is the same page with grey places for the pieces
- It only draws when something moves, so it doesn't use the battery at rest
- With reduced motion, or without WebGL, the same story is two pictures and the
  code as text (`public/page-closed.webp`, `public/page-open.webp`)

## Adding a project

Add it to `workData` in `assets/assets.js` with a 16:10 `screen` picture and a
`flow`: where a request starts, then one row per path. Only describe what the
project really does. It appears in the scene and in the list by itself.
