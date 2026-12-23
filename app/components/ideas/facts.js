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

// `use` is what I do with a tool, `proof` is where to see it. Don't count the
// projects anywhere: the site shows some of my work, not all of it.
export const tools = [
  { name: "React", group: "interface", use: "Interactive pages and apps", used: ALL, proof: "What I build interfaces with, this site included." },
  { name: "TypeScript", group: "interface", use: "Safer code, in the browser and on the server", used: ALL, proof: "I write my apps in it, so mistakes show up early." },
  { name: "Tailwind CSS", group: "interface", use: "Layouts for every screen", used: ALL, proof: "How I style pages for every screen." },
  { name: "Next.js", group: "interface", use: "Pages and server in one app", used: ["trendlama"], proof: "Runs the pages of TrendLama and its server. This site too." },
  { name: "Zustand", group: "interface", use: "What an app has to remember", used: ["trendlama", "resume"], proof: "Keeps the bag in TrendLama, so it survives a refresh." },
  { name: "React Router", group: "interface", use: "Moving between pages", used: ["resume"], proof: "Runs the pages and the server routes of AI Resume Analyzer." },
  { name: "TanStack Start", group: "interface", use: "Pages rendered on the server", used: ["primewheels"], proof: "Renders the car pages of PrimeWheels on the server." },
  { name: "Zod", group: "interface", use: "Checking forms and requests", used: ["trendlama"], proof: "Checks the checkout forms in TrendLama, and what its server receives." },
  { name: "three.js", group: "interface", use: "3D on the web", used: [], proof: "Draws the 3D page at the top of this site." },
  { name: "Node.js", group: "server", use: "Servers and APIs", used: ["trendlama", "resume"], proof: "Runs the server of AI Resume Analyzer, where the AI key stays secret." },
  { name: "Better Auth", group: "server", use: "Accounts and sign-in", used: ["trendlama"], proof: "Handles accounts in TrendLama, with email or Google." },
  { name: "Supabase", group: "server", use: "Server functions", used: ["mavens"], proof: "An Edge Function checks the Mavens Solution form and sends the email." },
  { name: "Express", group: "server", use: "REST APIs", used: [], proof: "I use it to build REST APIs." },
  { name: "MongoDB", group: "data", use: "Products, orders and accounts", used: ["trendlama"], proof: "Holds the products, stock, orders and accounts of TrendLama." },
  { name: "Firebase", group: "data", use: "Sign-in and private data", used: ["resume"], proof: "Accounts and saved CVs in AI Resume Analyzer. Rules let people read only their own." },
  { name: "Vitest", group: "tools", use: "Automated tests", used: ["trendlama", "resume", "mavens"], proof: "Runs my automated tests. TrendLama alone has 69." },
  { name: "Git", group: "tools", use: "The history of every change", used: ALL, proof: "Keeps the history of every project." },
  { name: "GitHub", group: "tools", use: "Sharing my code", used: ALL, proof: "Where my code is public." },
  { name: "Vite", group: "tools", use: "Fast builds", used: ["resume", "mavens", "primewheels"], proof: "Builds my React apps." },
  { name: "Vercel", group: "tools", use: "Putting sites online", used: ["trendlama", "resume", "mavens"], proof: "Hosts my sites, this one included." },
  { name: "Cloudflare", group: "tools", use: "Running apps close to their visitors", used: ["primewheels"], proof: "PrimeWheels runs on Cloudflare Workers." },
  { name: "VS Code", group: "tools", use: "Writing all of it", used: [], proof: "Where I write all of it." },
];
