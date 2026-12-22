// The whole stylesheet of this page, in the order it was built. The player
// switches these on and off, so what you see at a step is exactly this CSS.
// Step 0 shows the data and step 1 the plain HTML, before any CSS.
export const steps = [
  { phase: "Data", name: "Start with the data", css: "" },
  { phase: "HTML", name: "Give it meaning", css: "" },
  {
    phase: "Layout",
    name: "Set the page edges",
    css: `.page {
  padding: 0 clamp(20px, 4.5vw, 72px);
}
.page *, .page {
  box-sizing: border-box;
}`,
  },
  {
    phase: "Layout",
    name: "Fit the images",
    css: `.page img {
  display: block;
  width: 100%;
  height: auto;
}`,
  },
  {
    phase: "Layout",
    name: "Line up the header",
    css: `.page header, .page nav ul, .actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  align-items: center;
}
.page header {
  justify-content: space-between;
  min-height: 80px;
}
.page ul, .page dl, .page dd {
  margin: 0;
  padding: 0;
  list-style: none;
}`,
  },
  {
    phase: "Layout",
    name: "Give each project two columns",
    css: `.project {
  display: grid;
  gap: clamp(24px, 4vw, 56px);
  align-items: center;
}
@media (min-width: 900px) {
  .project { grid-template-columns: 5fr 7fr; }
  .project img { order: 1; }
}`,
  },
  {
    phase: "Layout",
    name: "Split the hero, about and contact",
    css: `@media (min-width: 900px) {
  .hero, .about, .contact {
    display: grid;
    grid-template-columns: 5fr 7fr;
    column-gap: clamp(32px, 6vw, 96px);
    align-items: start;
  }
  .hero h1 { grid-column: 1 / -1; }
  .actions { justify-content: flex-end; }
}`,
  },
  {
    phase: "Layout",
    name: "Lay out the lists and the form",
    css: `.services ul, .page form {
  display: grid;
  gap: 24px clamp(24px, 4vw, 56px);
}
.page label { display: grid; gap: 8px; }
.page dl > div { display: grid; gap: 4px 24px; padding: 16px 0; }
@media (min-width: 640px) {
  .services ul, .page form { grid-template-columns: 1fr 1fr; }
  .page form > :nth-child(n + 3) { grid-column: 1 / -1; }
  .page dl > div { grid-template-columns: 9rem 1fr; }
}`,
  },
  {
    phase: "Layout",
    name: "Let it breathe",
    css: `.page > main > section { padding-block: clamp(56px, 7vw, 96px); }
.page > main > .hero { padding-block: clamp(32px, 6vh, 72px) 24px; }
.page > main > .work { padding-top: 32px; }
.page :is(h1, h2, h3, p) { margin: 0; }
.page p + p { margin-top: 16px; }
.page dl { margin-top: 32px; }
.actions, .about img, .contact > div { margin-bottom: 32px; }
.intro { margin-bottom: 24px !important; }`,
  },
  {
    phase: "Type",
    name: "Choose the typeface",
    css: `.page, .page :is(input, textarea, button) {
  font-family: var(--sans), sans-serif;
  font-size: 18px;
  line-height: 1.5;
}`,
  },
  {
    phase: "Type",
    name: "Make the headline large and light",
    css: `.page h1 {
  font-size: clamp(44px, 8.6vw, 136px);
  font-weight: 340;
  line-height: 0.98;
  letter-spacing: -0.035em;
  text-wrap: balance;
  margin-bottom: clamp(28px, 5vh, 56px);
}`,
  },
  {
    phase: "Type",
    name: "Rank the other headings",
    css: `.page h2 {
  font-size: clamp(36px, 5vw, 72px);
  font-weight: 340;
  line-height: 1.02;
  letter-spacing: -0.03em;
  margin-bottom: clamp(24px, 3vw, 40px);
}
.page h3 {
  font-size: clamp(28px, 3.2vw, 44px);
  font-weight: 460;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin-bottom: 16px;
}
.services h3 { font-size: 26px; margin-bottom: 8px; }`,
  },
  {
    phase: "Type",
    name: "Keep lines short enough to read",
    css: `.page p { max-width: 54ch; text-wrap: pretty; }
.intro { font-size: clamp(20px, 1.7vw, 24px); line-height: 1.4; }
.page dt, .page label, .flow b { font-weight: 640; }`,
  },
  {
    phase: "Color",
    name: "Black on white, no blue links",
    css: `.page { background: #fff; color: #000; }
.page a { color: inherit; text-underline-offset: 5px; }
.page nav a, .page .home { text-decoration: none; }
.page .home { font-weight: 640; }`,
  },
  {
    phase: "Color",
    name: "Give each project its own color",
    css: `.project {
  border-radius: 24px;
  padding: clamp(20px, 3.4vw, 48px);
  margin-bottom: 24px;
}
.project:nth-of-type(1) { background: #c5b0f4; }
.project:nth-of-type(2) { background: #dceeb1; }
.project:nth-of-type(3) { background: #c8e6cd; }
.project:nth-of-type(4) { background: #f3c9b6; }`,
  },
  {
    phase: "Color",
    name: "Set the last sections apart",
    css: `.page > main > :is(.services, .contact) {
  border-radius: 24px;
  padding: clamp(28px, 6vw, 88px) clamp(20px, 5vw, 72px);
}
.services { background: #f4ecd6; }
.contact { background: #1f1d3d; color: #fff; margin-top: 24px; }
.page dl > div { border-top: 1px solid #000; }`,
  },
  {
    phase: "Color",
    name: "Turn the main actions into buttons",
    css: `.page .button {
  display: inline-flex;
  align-items: center;
  min-height: 52px;
  padding: 0 26px;
  border: 1.5px solid #000;
  border-radius: 999px;
  background: #000;
  color: #fff;
  font-weight: 540;
  text-decoration: none;
}
.page .button.quiet { background: #fff; color: #000; }
.contact .button { border-color: #fff; background: #fff; color: #000; }
.actions { gap: 10px; }`,
  },
  {
    phase: "Finish",
    name: "Shape the fields and photos",
    css: `.page :is(input, textarea) {
  width: 100%;
  padding: 13px 16px;
  border: 0;
  border-radius: 8px;
  background: #fff;
  color: #000;
}
.project img {
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: top left;
  border-radius: 12px;
}
.about img { border-radius: 24px; max-width: 420px; }
.send { display: flex; flex-wrap: wrap; gap: 12px 20px; align-items: center; }`,
  },
  {
    phase: "Finish",
    name: "Draw how each project works",
    css: `.flow { margin: 28px 0 !important; border-top: 1px solid #000; }
.flow li {
  padding: 10px 0;
  border-bottom: 1px solid #000;
  font-size: 16px;
}
.links { display: flex; flex-wrap: wrap; gap: 4px 24px; }
.page footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 28px;
  padding: 40px 0;
}`,
  },
  {
    phase: "Finish",
    name: "Answer the mouse and the keyboard",
    css: `.page a:not(.button), .page .button { transition: background-color .2s, color .2s; }
.page nav a:hover { text-decoration: underline; }
.page .button:hover { background: #ff3d8b; border-color: #ff3d8b; color: #000; }
.page :focus-visible { outline: 3px solid #000; outline-offset: 3px; }
.contact :focus-visible { outline-color: #fff; }
.page :is(a, button) { touch-action: manipulation; }
.page nav a, .links a { padding: 8px 0; }`,
  },
];

export const last = steps.length - 1;
