export interface Project {
  title: string;
  category: string;
  categoryKey: string;
  img: string;
  alt: string;
  href: string;
  live: string;
  github: string;
}

// NOTE: cover images are reused placeholders from public/. Drop real
// screenshots into public/ and update the `img` fields to replace them.
export const projects: Project[] = [
  {
    title: "Poker Stream (100xSchool)",
    category: "Full Stack",
    categoryKey: "full stack",
    img: "/poker-stream.png",
    alt: "Poker Stream — built for Harkirat Singh (100xSchool)",
    href: "https://poker-stream.onrender.com/",
    live: "https://poker-stream.onrender.com/",
    github: "https://github.com/rahul24167/poker-stream",
  },
  {
    title: "Kiwi Ortho",
    category: "Backend",
    categoryKey: "backend",
    img: "/kiwi-ortho.png",
    alt: "Kiwi Ortho — Ortho-Ops Patient Management Platform",
    href: "https://kiwiortho.com/",
    live: "https://kiwiortho.com/",
    github: "https://github.com/rahul24167",
  },
  {
    title: "ENTNT Landing Page",
    category: "Frontend",
    categoryKey: "frontend",
    img: "/entnt-landing.png",
    alt: "ENTNT Landing Page",
    href: "https://www.entnt.in/",
    live: "https://www.entnt.in/",
    github: "https://github.com/rahul24167",
  },
  {
    title: "Perpetual Futures Exchange",
    category: "Backend",
    categoryKey: "backend",
    img: "/bal.png",
    alt: "Perpetual Futures Exchange",
    href: "https://github.com/rahul24167/perpetual-futures",
    live: "https://github.com/rahul24167/perpetual-futures",
    github: "https://github.com/rahul24167/perpetual-futures",
  },
  {
    title: "Prediction Market",
    category: "Full Stack",
    categoryKey: "full stack",
    img: "/blogProject.png",
    alt: "Prediction Market",
    href: "https://github.com/rahul24167/pridiction-market",
    live: "https://github.com/rahul24167/pridiction-market",
    github: "https://github.com/rahul24167/pridiction-market",
  },
  {
    title: "Terminal Coding Agent",
    category: "Backend",
    categoryKey: "backend",
    img: "/pricingComp.png",
    alt: "Terminal Coding Agent",
    href: "https://github.com/rahul24167",
    live: "https://github.com/rahul24167",
    github: "https://github.com/rahul24167",
  },
  {
    title: "CreativeQuarter.in",
    category: "Full Stack",
    categoryKey: "full stack",
    img: "/creative-quarter.png",
    alt: "CreativeQuarter.in — Poster E-Commerce Storefront",
    href: "https://www.creativequarter.in/",
    live: "https://www.creativequarter.in/",
    github: "https://github.com/rahul24167",
  },
  {
    title: "Plency",
    category: "Frontend",
    categoryKey: "frontend",
    img: "/plency.png",
    alt: "Plency — Creative Studio Website",
    href: "https://plency.vercel.app/",
    live: "https://plency.vercel.app/",
    github: "https://github.com/rahul24167/plency",
  },
  {
    title: "Job Board",
    category: "Full Stack",
    categoryKey: "full stack",
    img: "/NitAlumini.png",
    alt: "Job Board",
    href: "https://github.com/rahul24167/job-board",
    live: "https://github.com/rahul24167/job-board",
    github: "https://github.com/rahul24167/job-board",
  },
];
