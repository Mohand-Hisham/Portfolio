import user_image from "./user-image.png";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import github from "./github.png";
import git from "./git.png";
import mongodb from "./mongodb.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.png";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import react_icon from "./react_icon.png";
import flash_icon from "./flash.png";
import responsive_icon from "./cross-platform.png";
import api_integration_icon from "./api-integration.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  firebase,
  github,
  git,
  mongodb,
  right_arrow_white,
  logo,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  react_icon,
  flash_icon,
  responsive_icon,
  api_integration_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
};

export const workData = [
  {
    title: "AI Resume Analyzer",
    description:
      "Scores a CV against a real job, tailors it, and builds ATS-ready CVs.",
    stack: ["React", "TypeScript", "React Router", "Tailwind CSS", "Zustand", "Firebase"],
    bgImage: "/resume-analyzer.png",
    link: "https://ai-resume-analyzer-three-pearl.vercel.app/",
    repo: "https://github.com/Mohand-Hisham/ai-resume-analyzer",
    // Shown by the X-ray. Facts come from the project README.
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
    title: "TrendLama",
    description: "Clothing store with category filters, cart and a validated checkout.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Zod"],
    bgImage: "/trendlama.png",
    link: "https://trendlama-shop.vercel.app/",
    repo: "https://github.com/Mohand-Hisham/trendlama-shop",
    // Shown by the X-ray. Facts come from the project README.
    flow: {
      start: ["Shopper", "Next.js pages"],
      paths: [
        [["Page URL", "holds the category"], ["Product grid", "filtered to match"]],
        [["Zustand", "holds the cart"], ["localStorage", "survives a refresh"]],
        [["Zod", "checks every form"], ["Demo payment", "no card is charged"]],
      ],
    },
  },
  {
    title: "Mavens Solution",
    description:
      "Lead-generation site for home-service contractors with a contact form that sends email.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    bgImage: "/Mavens.png",
    link: "https://mavens-solution.vercel.app/",
    repo: "https://github.com/Mohand-Hisham/Mavens-solution",
    // Shown by the X-ray. Facts come from the project README.
    flow: {
      start: ["Contact form", "checked in the browser"],
      paths: [
        [["Supabase", "Edge Function in Deno"], ["Resend", "sends the email"]],
      ],
    },
  },
  {
    title: "PrimeWheels",
    description:
      "Electric car catalog with search, filters, side-by-side compare and favorites.",
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS"],
    bgImage: "/KIENTIC.png",
    link: "https://prime-wheels.mohandhisham4-b15.workers.dev/",
    repo: "https://github.com/Mohand-Hisham/prime-wheels",
    // Shown by the X-ray. Facts come from the project README.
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
    icon: assets.react_icon,
    title: "Web design",
    description:
      "Building interactive web applications using React and Next.js",
    link: "",
  },
  {
    icon: assets.flash_icon,
    title: "Responsive Design",
    description: "Creating websites that work seamlessly across all devices",
    link: "",
  },
  {
    icon: assets.responsive_icon,
    title: "Performance Optimization",
    description:
      "Optimizing web applications for speed, SEO, and user experience",
    link: "",
  },
  {
    icon: assets.api_integration_icon,
    title: "API Integration",
    description:
      "Connecting frontends with backend services and third-party APIs",
    link: "",
  },
];

export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: "Languages",
    description: "HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Express, MongoDB",
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: "Education",
    description: "Bachelor of Computer Science, Ain Shams University",
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: "Projects",
    description: "4 deployed projects",
  },
];

export const toolsData = [
  { name: "VS Code", icon: assets.vscode },
  { name: "Firebase", icon: assets.firebase },
  { name: "MongoDB", icon: assets.mongodb },
  { name: "GitHub", icon: assets.github },
  { name: "Git", icon: assets.git },
];
