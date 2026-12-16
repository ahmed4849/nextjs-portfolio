# Muhammad Ahmad — Developer Portfolio

A modern, high-performance developer portfolio built with **Next.js 16**, **React 19**, **TypeScript 5**, and **Tailwind CSS 4**. Designed for a **Full Stack .NET & Angular Developer** with a dark-native editorial aesthetic, real project visuals, an interactive `.NET 8` & Angular architecture workflow explorer, clickable certificates, an ATS-friendly CV PDF, and direct email delivery via **Web3Forms**.

**Live Site:** [https://nextjs-portfolio-gamma-six.vercel.app](https://nextjs-portfolio-gamma-six.vercel.app)

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-blue?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Deployed on Vercel](https://img.shields.io/badge/Live-Vercel-black?style=flat&logo=vercel)](https://nextjs-portfolio-gamma-six.vercel.app)

---

## ✨ Highlights & Sections

- **Hero & Interactive Particle Sculpture:** Custom interactive 3D canvas with global pause/resume motion controls, plus direct **Explore my work**, **Download CV**, and **Let's talk** actions.
- **01 · Selected Work (Two-Tier Showcase):**
  - **Featured 2×2 Visual Grid:** Straight `16:10` dark browser frames with real screenshots for **EStore** *(Team Project)*, **TechLogX AI Assistant** *(Company Project — Ollama RAG chatbot)*, **Employee Management System** *(Personal Project)*, and **3D Interactive Portfolio** *(Live)*.
  - **APIs & Additional Engineering:** Compact text-first cards for **E-commerce Web Application** *(Public GitHub Repo)*, **XPrice**, **BookStore API**, **Ordering System APIs**, and **Country API**.
  - **Filterable & Searchable:** Filter by `All work`, `Full stack`, `Backend`, or `Frontend`, search by title/technology, and inspect detailed case-study modals with **Key Engineering Highlights**.
- **02 · System Architecture Workflow:** Interactive 4-tier `.NET 8` & Angular workflow diagram (**Payroll & Timesheet Flow**, **Local LLM & RAG Query**, **E-Commerce Order Pipeline**) with `Play Trace` / `Pause`, step-by-step controls, clickable nodes, and a synced C#/TypeScript contract inspector.
- **03 · About & My Toolkit:** Tabbed skill showcase across **Engineering** (`C# & .NET 8`, `ASP.NET Core`, `EF Core`, `CQRS & MediatR`, `Clean Architecture`, `Docker`, `Hangfire`, `SonarQube`, `SQL Server / MySQL / SQLite`), **Interface** (`Angular`, `TypeScript`, `JavaScript`, `Tailwind`, `Three.js`), and **Exploration** (`Generative AI`, `Ollama & RAG`, `Agentic AI & n8n`).
- **04 · The Journey & Verified Credentials:** Experience timeline (**Encodal — Aug 2025 – Present · 1+ Year**, **NTRC Faisalabad**), Education, and **10 clickable certificates** opening in new tabs (verified issuer URLs + hosted certificate PDFs).
- **05 · Contact & CV:** Working **Web3Forms** contact form with honeypot spam protection, direct links (Email, GitHub, LinkedIn, Phone, Resume), and a downloadable 1-page ATS-friendly CV (`public/Muhammad_Ahmad_CV.pdf`) with embedded clickable certificate links.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Static Prerendering)
- **UI Library:** [React 19](https://react.dev/) & [Radix UI](https://www.radix-ui.com/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/) + Custom Dark-Native CSS
- **Icons:** [Lucide React](https://lucide.dev/)
- **Type Safety & Validation:** [TypeScript 5](https://www.typescriptlang.org/) & [Zod](https://zod.dev/)
- **Contact Delivery:** [Web3Forms](https://web3forms.com/)
- **Hosting:** [Vercel](https://vercel.com/)

---

## 📁 Project Structure

```text
nextjs-portfolio/
├── app/
│   ├── admin/                          # Portfolio admin management view
│   ├── api/
│   │   ├── admin/route.ts              # Admin API endpoints
│   │   ├── contact/route.ts            # Contact form handler (Web3Forms)
│   │   └── session/route.ts            # Session authentication endpoint
│   ├── globals.css                     # Theme variables, typography & base button styles
│   ├── layout.tsx                      # Root HTML layout & metadata
│   ├── page.tsx                        # Static portfolio entry page
│   ├── portfolio.css                   # Section layout, cards, modals & responsive styles
│   └── portfolio.tsx                   # Main portfolio page composition
├── components/
│   ├── portfolio/
│   │   ├── architecture-diagram.tsx    # Interactive .NET 8 & Angular workflow diagram
│   │   ├── architecture-diagram.css    # Scoped styles for architecture diagram
│   │   ├── contact-form.tsx            # Contact form with validation & status feedback
│   │   ├── particle-sculpture.tsx      # Interactive 3D particle canvas
│   │   ├── project-gallery.tsx         # Two-tier project grid, filters & case-study modals
│   │   └── use-motion.ts               # Scroll reveals & global motion toggle hooks
│   └── ui/                             # Reusable UI primitives (Button, Dialog, Input)
├── lib/
│   ├── architecture.ts                 # 4 tiers, 8 nodes & 3 end-to-end architecture workflows
│   ├── content.ts                      # Centralized profile, skills, projects, experience & certs
│   ├── server.ts                       # Validation schemas & API helpers
│   └── utils.ts                        # Shared utility helpers
├── public/
│   ├── Muhammad_Ahmad_CV.pdf           # ATS-friendly 1-page CV with clickable cert links
│   ├── certificates/                   # Hosted verified certificate PDFs (10 files)
│   └── projects/                       # Real project screenshots (EStore, TechLogX, EMS, 3D)
├── package.json
└── README.md
```

---

## 🚀 Getting Started Locally

### Prerequisites

- **Node.js** `>= 22.13.0`
- **npm** (or pnpm / yarn)

### Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/ahmed4849/nextjs-portfolio.git
   cd nextjs-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verify TypeScript & Production Build

```bash
npm run typecheck
npm run build
```

---

## 📝 Updating Portfolio Content

- **Profile, Skills, Projects, Experience, Education & Certificates:** Edit `lib/content.ts`.
- **Architecture Workflows & Code Contracts:** Edit `lib/architecture.ts`.
- **CV PDF:** Replace `public/Muhammad_Ahmad_CV.pdf`.
- **Project Screenshots & Certificates:** Add assets under `public/projects/` or `public/certificates/`.

---

## 🌐 Deployment

Pushes to `main` automatically build and deploy to Vercel:
- **Live URL:** [https://nextjs-portfolio-gamma-six.vercel.app](https://nextjs-portfolio-gamma-six.vercel.app)
- **Framework Preset:** Next.js (`npm run build`)

---

## 📬 Contact & Connect

- **Developer:** Muhammad Ahmad — Full Stack .NET Developer
- **Portfolio:** [nextjs-portfolio-gamma-six.vercel.app](https://nextjs-portfolio-gamma-six.vercel.app)
- **Email:** [ahmed.asif4849@gmail.com](mailto:ahmed.asif4849@gmail.com)
- **LinkedIn:** [linkedin.com/in/m-ahmed-4849as](https://www.linkedin.com/in/m-ahmed-4849as)
- **GitHub:** [github.com/ahmed4849](https://github.com/ahmed4849)

---

Crafted with intention.
