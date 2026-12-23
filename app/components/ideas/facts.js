// What the four ideas say. Every line comes from the code or the README of the
// project it names, so check there before changing one.
export const EMAIL = "mohandhisham4@gmail.com";
export const CV = "/Mohanad-Hisham-CV.pdf";

export const projects = {
  resume: "AI Resume Analyzer",
  trendlama: "TrendLama",
  mavens: "Mavens Solution",
  primewheels: "PrimeWheels",
};
const ALL = Object.keys(projects);

export const groups = [
  { id: "interface", name: "Interface", text: "What people see and press." },
  { id: "server", name: "Server", text: "The work the browser can't be trusted with." },
  { id: "data", name: "Database", text: "What has to be there tomorrow." },
  { id: "tools", name: "Tools", text: "How it gets checked and put online." },
];

export const tools = [
  { name: "React", group: "interface", used: ALL, proof: "All four projects are built with it." },
  { name: "TypeScript", group: "interface", used: ALL, proof: "All four projects are written in it." },
  { name: "Tailwind CSS", group: "interface", used: ALL, proof: "All four projects are styled with it." },
  { name: "Next.js", group: "interface", used: ["trendlama"], proof: "Runs the pages of TrendLama and its server. This site too." },
  { name: "Zustand", group: "interface", used: ["trendlama", "resume"], proof: "Keeps the bag in TrendLama, so it survives a refresh." },
  { name: "React Router", group: "interface", used: ["resume"], proof: "Runs the pages and the server routes of AI Resume Analyzer." },
  { name: "TanStack Start", group: "interface", used: ["primewheels"], proof: "Renders the car pages of PrimeWheels on the server." },
  { name: "Zod", group: "interface", used: ["trendlama"], proof: "Checks the checkout forms in TrendLama, and what its server receives." },
  { name: "three.js", group: "interface", used: [], proof: "Draws the 3D page at the top of this site." },
  { name: "Node.js", group: "server", used: ["trendlama", "resume"], proof: "Runs the server of AI Resume Analyzer, where the AI key stays secret." },
  { name: "Better Auth", group: "server", used: ["trendlama"], proof: "Handles accounts in TrendLama, with email or Google." },
  { name: "Supabase", group: "server", used: ["mavens"], proof: "An Edge Function checks the Mavens Solution form and sends the email." },
  { name: "Express", group: "server", used: [], proof: "I use it to build REST APIs." },
  { name: "MongoDB", group: "data", used: ["trendlama"], proof: "Holds the products, stock, orders and accounts of TrendLama." },
  { name: "Firebase", group: "data", used: ["resume"], proof: "Accounts and saved CVs in AI Resume Analyzer. Rules let people read only their own." },
  { name: "Vitest", group: "tools", used: ["trendlama", "resume", "mavens"], proof: "Runs the tests of three projects. TrendLama alone has 69." },
  { name: "Git", group: "tools", used: ALL, proof: "Keeps the history of every project." },
  { name: "GitHub", group: "tools", used: ALL, proof: "The code of all four projects is public there." },
  { name: "Vite", group: "tools", used: ["resume", "mavens", "primewheels"], proof: "Builds three of the four projects." },
  { name: "Vercel", group: "tools", used: ["trendlama", "resume", "mavens"], proof: "Hosts three of the four projects, and this site." },
  { name: "Cloudflare", group: "tools", used: ["primewheels"], proof: "PrimeWheels runs on Cloudflare Workers." },
  { name: "VS Code", group: "tools", used: [], proof: "Where I write all of it." },
];

/** "All four projects", or the names of the projects a tool is used in. */
export const usedIn = ({ used, proof }) =>
  used.length === ALL.length ? "All four projects" : used.map((id) => projects[id]).join(", ") || proof;
