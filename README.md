# Mohanad Hisham | Portfolio

My personal portfolio site. It introduces me as a full-stack web developer in Cairo, Egypt, lists my skills, links some of my projects with its live demo and source code, and lets visitors download my CV or send me a message.

**Live site:** https://portfolio-puce-tau-26.vercel.app

## Features

- **A page that comes apart:** a real page from TrendLama opens into its pieces in 3D while the visitor scrolls. Each piece turns around to show the code that runs it, then the page closes and turns to the other projects.
- **The red dot:** the dot of the logo runs down the page as one order in an online store, and lights up each tool when it is level with it. It ends in the Send button.
- **How it works:** a button on every project swaps the screenshot for a diagram of how that project works.
- **Projects section:** each project card shows what it does, its tech stack, a live demo link and a link to its GitHub repository.
- **Dark and light mode:** dark by default, and the visitor's choice is remembered.
- **Contact form:** messages are delivered by email through [Web3Forms](https://web3forms.com).
- **CV download:** the latest CV as a PDF, from the first screen and the About section. The red dot flies to where the browser shows its downloads.
- **Responsive layout:** mobile side menu and layouts for phone, tablet and desktop.

## Tech stack

- Next.js (App Router) and React
- Tailwind CSS
- three.js for the 3D page, Motion for the scroll
- Deployed on Vercel

## Projects shown

| Project | What it is | Stack | Code |
| --- | --- | --- | --- |
| TrendLama | Clothing store with search, accounts, Google login, stock and orders | Next.js, TypeScript, MongoDB, Better Auth, Tailwind CSS, Zustand | [trendlama-shop](https://github.com/Mohand-Hisham/trendlama-shop) |
| Mavens Solution | Lead-generation site with an email contact form | React, TypeScript, Vite, Tailwind CSS, Supabase | [Mavens-solution](https://github.com/Mohand-Hisham/Mavens-solution) |
| Ardenne | Car store where visitors build any of fifteen cars to order, with a 3D view | React, TypeScript, TanStack Start, Tailwind CSS, three.js, WebGL | [prime-wheels](https://github.com/Mohand-Hisham/prime-wheels) |
| AI Resume Analyzer | CV checker, job tailoring and ATS-ready CV builder | React, TypeScript, React Router, Tailwind CSS, Zustand, Firebase | [ai-resume-analyzer](https://github.com/Mohand-Hisham/ai-resume-analyzer) |

## Run it locally

```bash
git clone https://github.com/Mohand-Hisham/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

- `app/components/Home.jsx`: the single page and the light and dark mode logic
- `app/components/Showcase.jsx`: the first screen and the scroll story
- `app/components/page3d/`: the 3D page, its pieces and the code on them
- `app/components/RedDot.jsx`: the line and everything on it: skills, About and Contact
- `app/components/DownloadCV.jsx`: the CV button and the dot that flies from it
- `app/components/`: the other parts (NavBar, Work, Footer)
- `DESIGN.md`: colors, type and the rules for using them
- `assets/assets.js`: images and project data
- `public/`: project screenshots and the CV PDF

## Contact

- GitHub: [Mohand-Hisham](https://github.com/Mohand-Hisham)
- LinkedIn: [mohand-hisham](https://www.linkedin.com/in/mohand-hisham/)
