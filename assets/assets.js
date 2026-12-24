import user_image from "./user-image.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import profile_img from "./profile-img.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";

export const assets = {
  user_image,
  logo,
  logo_dark,
  profile_img,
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
    id: "ardenne",
    title: "Ardenne",
    screen: "/screens-ardenne.webp",
    description:
      "Visitors compare fifteen real cars, then build one to order: paint, wheels, brakes and interior, with a 3D view to walk around it. The checkout is a demo.",
    decision:
      "Each car is rendered in layers that the browser mixes with WebGL, so a new paint shows at once, without loading a new picture.",
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "three.js", "WebGL"],
    bgImage: "/screens-ardenne.webp",
    link: "https://ardenne-cars.vercel.app/",
    repo: "https://github.com/Mohand-Hisham/prime-wheels",
    // Shown by "How it works". Facts come from the project README.
    flow: {
      start: ["Visitor", "picks the options"],
      paths: [
        [["Blender", "renders the layers"], ["WebGL 2", "mixes them into the picture"]],
        [["three.js", "loads when 360° opens"], ["3D model", "walk around, sit inside"]],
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
