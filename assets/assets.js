import user_image from "./user-image.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import github from "./github.png";
import git from "./git.png";
import mongodb from "./mongodb.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import profile_img from "./profile-img.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";

export const assets = {
  user_image,
  vscode,
  firebase,
  github,
  git,
  mongodb,
  logo,
  logo_dark,
  profile_img,
  moon_icon,
  sun_icon,
  menu_black,
  menu_white,
  close_black,
  close_white,
};

export const workData = [
  {
    id: "resume",
    title: "AI Resume Analyzer",
    screen: "/screens-resume.webp",
    description:
      "Job seekers compare their CV with a real job posting, accept or reject each suggested edit, and export a clean PDF or Word file.",
    decision:
      "The AI finds the evidence and rates the writing. The final score is calculated in code, so the same evidence always gets the same score.",
    stack: ["React", "TypeScript", "React Router", "Tailwind CSS", "Zustand", "Firebase"],
    bgImage: "/resume-analyzer.png",
    link: "https://ai-resume-analyzer-three-pearl.vercel.app/",
    repo: "https://github.com/Mohand-Hisham/ai-resume-analyzer",
    // Shown by "How it works". Facts come from the project README.
    flow: {
      start: ["Browser", "React Router, Zustand"],
      paths: [
        [["/api/ai", "keeps the AI key secret"], ["AI model", "reads the CV"]],
        [["/api/job", "reads job links safely"], ["Job page", "the real posting"]],
        [["Firebase Auth", "who is signed in"], ["Firestore", "rules guard each record"]],
      ],
    },
  },
  {
    id: "trendlama",
    title: "TrendLama",
    screen: "/screens-trendlama.webp",
    description:
      "Shoppers search 230 products, log in with email or Google, and find their orders in their account. The payment is a demo.",
    decision:
      "An order and its stock are saved in one step in MongoDB, so two people can never buy the same last item.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Better Auth", "Tailwind CSS", "Zustand"],
    bgImage: "/trendlama-shop.png",
    link: "https://trendlama-shop.vercel.app/",
    repo: "https://github.com/Mohand-Hisham/trendlama-shop",
    // Shown by "How it works". Facts come from the project README.
    flow: {
      start: ["Shopper", "Next.js pages"],
      paths: [
        [["/api/orders", "works out the real price"], ["MongoDB", "saves order and stock together"]],
        [["Better Auth", "email or Google"], ["Sessions", "kept in the database"]],
        [["Zustand", "holds the bag"], ["localStorage", "survives a refresh"]],
      ],
    },
  },
  {
    id: "mavens",
    title: "Mavens Solution",
    screen: "/screens-mavens.webp",
    description:
      "Contractors read how a lead-generation company works and send their details. The team gets each message by email.",
    decision:
      "The form posts to a Supabase Edge Function, so the email key never reaches the browser.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    bgImage: "/mavens-solution.png",
    link: "https://mavens-solution.vercel.app/",
    repo: "https://github.com/Mohand-Hisham/Mavens-solution",
    // Shown by "How it works". Facts come from the project README.
    flow: {
      start: ["Contact form", "checked in the browser"],
      paths: [
        [["Supabase", "Edge Function in Deno"], ["Resend", "sends the email"]],
      ],
    },
  },
  {
    id: "primewheels",
    title: "PrimeWheels",
    screen: "/screens-primewheels.webp",
    description:
      "Visitors search and filter electric cars, save favorites and compare models side by side.",
    decision:
      "Pages are rendered on the server, so the cars are already there when the page opens.",
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS"],
    bgImage: "/KIENTIC.png",
    link: "https://prime-wheels.mohandhisham4-b15.workers.dev/",
    repo: "https://github.com/Mohand-Hisham/prime-wheels",
    // Shown by "How it works". Facts come from the project README.
    flow: {
      start: ["Visitor", "React 19 pages"],
      paths: [
        [["TanStack Start", "renders on the server"], ["cars.ts", "typed car data"]],
        [["Context store", "cart and favorites"], ["localStorage", "survives a reload"]],
      ],
    },
  },

  // {
  //   title: "appie",
  //   description: "Modern app showcase website",
  //   bgImage: "/work-3.png",
  //   link: "https://appie-mohandd.netlify.app/",
  // },
];

export const serviceData = [
  {
    title: "Web apps",
    description:
      "React and Next.js apps in TypeScript, from the first component to the live site. All four projects above are built this way.",
  },
  {
    title: "APIs and data",
    description:
      "Server routes, sign-in and databases. In TrendLama they keep products, stock, orders and accounts in MongoDB.",
  },
  {
    title: "Layouts for every screen",
    description:
      "One page that works on a phone, a tablet and a wide monitor, with a mouse, a finger or a keyboard.",
  },
  {
    title: "Forms that work",
    description:
      "Clear errors, checked input and messages that arrive. Mavens Solution sends each one by email through a server function.",
  },
];

export const infoList = [
  {
    title: "Front end",
    description: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS",
  },
  {
    title: "Back end",
    description: "Node.js, Express, MongoDB, Firebase, Supabase",
  },
  {
    title: "Education",
    description: "BSc in Computer Science, Ain Shams University, 2025",
  },
  {
    title: "Languages",
    description: "Arabic (native), English (excellent)",
  },
];

export const toolsData = [
  { name: "VS Code", icon: assets.vscode },
  { name: "Firebase", icon: assets.firebase },
  { name: "MongoDB", icon: assets.mongodb },
  { name: "GitHub", icon: assets.github },
  { name: "Git", icon: assets.git },
];
