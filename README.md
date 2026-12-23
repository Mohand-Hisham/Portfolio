# Mohanad Hisham | Portfolio

My personal portfolio site. It introduces me as a full-stack web developer in Cairo, Egypt, lists my skills and services, links each of my projects with its live demo and source code, and lets visitors download my CV or send me a message.

**Live site:** https://portfolio-puce-tau-26.vercel.app

## Features

- **X-ray first screen:** a lens follows the cursor (or a finger on touch screens) and shows what is behind the page: the hero's real source code and how a request travels through the AI Resume Analyzer.
- **A store taken apart by scrolling:** TrendLama opens in 3D into its interface, bag, server and database, and one order drops through them.
- **X-ray on every project:** a button swaps the screenshot for a diagram of how that project works.
- **Projects section:** each project card shows what it does, its tech stack, a live demo link and a link to its GitHub repository.
- **Light and dark mode:** follows the visitor's system setting and remembers their choice.
- **Contact form:** messages are delivered by email through [Web3Forms](https://web3forms.com).
- **CV download:** the latest CV as a PDF from the header.
- **Responsive layout:** mobile side menu and layouts for phone, tablet and desktop.

## Tech stack

- Next.js (App Router) and React
- Tailwind CSS
- Motion for the X-ray lens and the scroll scene
- Deployed on Vercel

## Projects shown

| Project | What it is | Stack | Code |
| --- | --- | --- | --- |
| TrendLama | Clothing store with search, accounts, Google login, stock and orders | Next.js, TypeScript, MongoDB, Better Auth, Tailwind CSS, Zustand | [trendlama-shop](https://github.com/Mohand-Hisham/trendlama-shop) |
| Mavens Solution | Lead-generation site with an email contact form | React, TypeScript, Vite, Tailwind CSS, Supabase | [Mavens-solution](https://github.com/Mohand-Hisham/Mavens-solution) |
| PrimeWheels | Electric car catalog with search, filters and compare | React, TypeScript, TanStack Start, Tailwind CSS | [prime-wheels](https://github.com/Mohand-Hisham/prime-wheels) |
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

- `app/page.js`: loads the hero source code for the X-ray lens
- `app/components/Home.jsx`: the single page and the light and dark mode logic
- `app/components/Header.jsx`, `HeroLayer.jsx`: the lens, and the layout it reveals
- `app/components/Teardown.jsx`, `TeardownScene.jsx`: the scroll scene, its texts and its 3D layers
- `app/components/`: the sections (NavBar, Header, Work, About, Services, Contact, Footer)
- `DESIGN.md`: colors, type and the rules for using them
- `assets/assets.js`: images, project data, services and skills
- `public/`: project screenshots and the CV PDF

## Contact

- GitHub: [Mohand-Hisham](https://github.com/Mohand-Hisham)
- LinkedIn: [mohand-hisham](https://www.linkedin.com/in/mohand-hisham/)
