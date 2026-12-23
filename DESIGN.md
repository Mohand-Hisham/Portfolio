# Design

The site has one idea: **I build what you see, and everything behind it.**
A laptop shows the finished work. Scrolling takes it apart and shows what is
behind the screen, then it closes and shows the projects.

The direction comes from a few references: near-black pages with one object lit
from the edges ([MetaLab](https://getdesign.md/design-md/metalab) and
[Raycast](https://getdesign.md/raycast/design-md) on getdesign.md), and
portfolios that say who and what in the first line (brittanychiang.com,
rauno.me).

## The one rule

**Red (`--accent`) is the dot of the logo.** It marks the main button, the
chosen project and small lights on the laptop. Never use it for text or large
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
page: only the laptop has depth.

## The laptop

- `laptop/model.js` builds it from simple shapes. Each part has a home and a
  distance it flies out. There is no model file to download
- `laptop/scene.js` has the lights, the camera and `SHOTS`: where the camera is
  at each moment of the scroll
- `Showcase.jsx` has the texts and when each one is shown
- It only draws when something moves, so it doesn't use the battery at rest
- With reduced motion, or without WebGL, the same story is two pictures
  (`public/laptop-closed.webp`, `public/laptop-open.webp`)
- The chips and texts only name tools that the projects really use

## Adding a project

Add it to `workData` in `assets/assets.js` with a 16:10 `screen` picture and a
`flow`: where a request starts, then one row per path. Only describe what the
project really does. It appears on the laptop and in the list by itself.
