import { groups, tools, usedIn } from "../facts";

const looks = {
  interface: { face: "#f3f2f0", text: "#131316", soft: "#55555e", line: "#cfcfd6", edge: "#b9bac2" },
  server: { face: "#9a9aa5", text: "#0b0b0e", soft: "#2b2b33", line: "#82828d", edge: "#83848e" },
  data: { face: "#33333d", text: "#f3f2f0", soft: "#c1c0c9", line: "#4a4a56", edge: "#474752" },
  tools: { face: "#1b1b22", text: "#f3f2f0", soft: "#a9a8b2", line: "#33333d", edge: "#33333d" },
};

const texts = {
  interface: "What people see and press. Fast, clear and at home on a phone.",
  server: "The work the browser can't be trusted with: prices, keys and accounts.",
  data: "What has to be there tomorrow. Saved once, and only for who may see it.",
  tools: "How all of it gets checked, saved and put online.",
};

/** From the top of the stack to the bottom. Under everything is the person. */
export const plates = [
  ...groups.map(({ id, name }) => ({
    id,
    name,
    text: texts[id],
    look: looks[id],
    rows: tools
      .filter(({ group }) => group === id)
      .map((tool) => ({ name: tool.name, long: tool.proof, short: tool.used.length === 3 ? "Three projects" : usedIn(tool) })),
  })),
  {
    id: "me",
    name: "Me",
    look: { face: "#f3f2f0", text: "#131316", soft: "#4a4a53", line: "#cfcfd6", edge: "#55555f" },
    photo: "/me.webp",
    title: "I'm Mohanad.",
    story: [
      "I'm a full-stack developer in Cairo, Egypt.",
      "I finished my BSc in Computer Science at Ain Shams University in 2025, and I have built and published four web apps.",
      "I speak Arabic, my first language, and excellent English.",
      "I'm looking for a full-stack role.",
    ],
  },
];

// The scroll, from 0 to 1: the stack opens, every plate gets a turn, it closes.
export const LENGTH = 680;
export const OPEN = [0.03, 0.15];
export const CLOSE = [0.945, 0.995];
const FIRST = 0.16;
const TURN = (CLOSE[0] - FIRST) / plates.length;

/** How far plate `index` is in its own turn. Below 0 and above 1 it is in the stack. */
export const inTurn = (t, index) => (t - FIRST - index * TURN) / TURN;
/** The moment a plate is in front and still shows its front. */
export const momentOf = (index) => FIRST + (index + 0.3) * TURN;
/** The plate in front, or -1. */
export const plateAt = (t) => {
  const index = Math.floor((t - FIRST) / TURN);
  return t < FIRST || index >= plates.length ? -1 : index;
};
