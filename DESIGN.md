# Design

The site has one idea: **I build what you see, and everything behind it.**
The finished page is violet and white. What is behind it is lime.

The colors, radii and button style are adapted from the
[Sentry-inspired design file](https://getdesign.md/sentry/design-md) on
getdesign.md. Fonts, layout, the lens and the lime rule are this site's own.

## The one rule

**Lime (`#c2ef4e`) means X-ray, and nothing else.** It is used for the lens, the
X-ray panels and the buttons that open them. Never use it for headings, links or
other buttons.

## Color

Set in `app/globals.css`, used through Tailwind names.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| `canvas` | `#ffffff` | `#1f1633` | Page and cards |
| `band` | `#f5f3fa` | `#150f23` | Every second section, tags |
| `ink` | `#1f1633` | `#ffffff` | Text, solid buttons |
| `muted` | `#5c5470` | `#bdb8c0` | Secondary text |
| `line` | `#cfcfdb` | `#4a3f73` | Borders |
| `xray` | `#c2ef4e` | `#c2ef4e` | X-ray only, with `xray-ink` text |

## Type

- **Bricolage Grotesque**, extra bold and slightly condensed: headings
- **Rubik**: everything else. Button labels are uppercase and bold
- **JetBrains Mono**: code, and labels inside the X-ray

## Shape

4px for tags, 6px for fields, 8px for buttons, 18px for cards and images. No
shadows: sections are separated by color and thin lines.

## Adding a project

Add it to `workData` in `assets/assets.js` with a `flow`: where a request starts,
then one row per path. Only describe what the project really does.

## Second concept: build replay (`/v2`, test version)

A page that builds itself from its data, one piece of CSS at a time. The order
and the CSS live in `app/(replay)/v2/steps.js`; the player only switches those
pieces on and off, so the code it shows is the code that is running.

Its look is adapted from the
[Figma-inspired design file](https://getdesign.md/figma/design-md): white page,
large light headings, black pills, one pastel block per project. Magenta is for
the timeline and button hover only.

The two concepts have separate root layouts, `app/(xray)` and `app/(replay)`, so
neither one's CSS reaches the other. **Before going live, keep one and delete the
other folder.** Text and project data are shared through `assets/assets.js`.
