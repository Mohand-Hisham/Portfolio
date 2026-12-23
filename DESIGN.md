# Design

The site has one idea: **I build what you see, and everything behind it.**
The finished page is violet and white. What is behind it is lime.

The colors, radii and button style are adapted from the
[Sentry-inspired design file](https://getdesign.md/sentry/design-md) on
getdesign.md. Fonts, layout, the lens and the lime rule are this site's own.

## The one rule

**Lime (`#c2ef4e`) means X-ray, and nothing else.** It is used for the lens, the
X-ray panels, the inner layers of the teardown and the buttons that open them. Never use it for headings, links or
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

## The teardown

Under the hero, TrendLama lifts apart into interface, bag, server and database
while the page scrolls, and one order drops through them. It is always dark, so
the lime layers stand out in both themes.

- Everything is worked out from one number, the scroll position `t` (0 to 1), at
  the top of `TeardownScene.jsx`. The texts and their timing are in `Teardown.jsx`
- It is CSS 3D with one screenshot. No video and no 3D library
- With reduced motion it is a still, opened picture with all texts below it
- Only show what TrendLama's code really does

## Adding a project

Add it to `workData` in `assets/assets.js` with a `flow`: where a request starts,
then one row per path. Only describe what the project really does.
