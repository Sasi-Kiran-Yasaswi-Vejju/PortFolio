# Vejju Sasi Kiran Yasaswi — Developer Portfolio

A modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

All content, metrics, links, skills, projects, research, education, and certifications are sourced strictly from `resume.pdf` and the public GitHub profile (`https://github.com/Sasi-Kiran-Yasaswi-Vejju`).

## Features

- **Dark-first aesthetic** with electric cyan / blue / violet accents, selective glassmorphism, subtle grid/ambient glow, and persistent **Dark / Light theme toggle**.
- **Hero section** with animated role typing effect, profile photograph placeholder, primary CTAs (**View My Projects** & **Get In Touch**), and GitHub / LinkedIn / LeetCode links.
- **Categorized Technical Skills** across 8 domains with honest proficiency tags (`Beginner`, `Learning`, `Resume`, `Schema`).
- **Interactive Featured Projects** (9 verified builds) with category filtering, bespoke domain-specific SVG visuals, live demo / GitHub links, and a **Case Study modal** with problem, approach, key features, and verified benchmarks.
- **Research & Publications** highlighting the **ICCI 2026 accepted paper** on Adaptive-Reward Deep Reinforcement Learning (ADRS) separately from ongoing 4-laptop physical-cluster work.
- **Education & Credentials** timeline and verified **Oracle AI Vector Search Certified Professional** ShareBadge link.
- **Live GitHub Activity** integrated with the public GitHub REST API, 15-minute session caching, language distribution chart, and transparent snapshot fallback if rate-limited.
- **Contact Section** with copy-to-clipboard email, direct channels, and validated form supporting **Web3Forms**, **Formspree / custom endpoint**, or a pre-filled `mailto:` draft fallback.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Building for Production

```bash
npm run build
npm start
```

## Customization Checklists

1. **Profile Photograph**: Place your headshot at `public/profile.jpg` and replace the placeholder box in `src/components/Hero.tsx` with `<img src="/profile.jpg" alt="Vejju Sasi Kiran Yasaswi" className="h-full w-full object-cover" />`.
2. **Research Paper PDF / DOI**: Add `paperUrl` in `src/data/portfolio.ts` under `RESEARCH_ITEMS` once proceedings are published.
3. **Contact Form Delivery**: Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY` (or `NEXT_PUBLIC_CONTACT_ENDPOINT`).
