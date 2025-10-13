# 🤖 AGENTS.md

**Project:** Web Application (Next.js 15 + Tailwind CSS v4)  
**Maintainer:** Kevin Ryan  
**Repository Type:** Static site exported with Next.js and deployed via GitHub Pages  
**Last Updated:** October 2025  

---

## 🧭 Purpose

This file defines the **autonomous agent roles and collaboration protocols** for maintaining and extending this application using OpenAI Codex-compatible workflows.

Each agent acts as a modular contributor focused on a single area of responsibility—architecture, UI, automation, or delivery.  
The goal is to enable predictable, auditable, and low-friction collaboration between human developers and AI agents.

---

## ⚙️ Tech Stack Summary

| Layer | Technology | Purpose |
|-------|-------------|----------|
| Framework | **Next.js 15 (App Router + Turbopack)** | React-based static and hybrid app framework |
| Language | **TypeScript 5** | Type-safe logic and component design |
| UI | **React 19 + Tailwind CSS v4 + shadcn/ui** | Utility-first styling and composable components |
| Icons | **lucide-react** | Lightweight icon set |
| Build Automation | **Gulp 5 + PostCSS + Autoprefixer + CSSNano** | Asset optimization pipeline |
| CI/CD | **GitHub Actions + GitHub Pages** | Automated build and deploy |
| DNS/CDN | **Cloudflare** | HTTPS, caching, and redirects |

---

## 🧩 Core Agent Roles

### 🏗 1. Architect Agent
**Goal:** Maintain application architecture, configuration, and performance baselines.  
**Responsibilities**
- Manage `next.config.mjs`, TypeScript config, and environment variables.  
- Define directory structure (`app/`, `components/`, `lib/`, `public/`).  
- Approve major dependency upgrades.  
**Outputs:** ADR files, configuration updates, dependency graphs.

---

### 🎨 2. UI Agent
**Goal:** Build, refactor, and document React components.  
**Responsibilities**
- Implement components with `tsx` and Tailwind utilities.  
- Maintain responsive layouts and accessibility (WAI-ARIA).  
- Reuse shadcn/ui primitives and ensure design consistency.  
**Outputs:** `/components/*.tsx`, style utilities, Storybook or preview docs.

---

### ⚙️ 3. Automation Agent
**Goal:** Manage build and optimization pipelines.  
**Responsibilities**
- Configure Gulp tasks for CSS/JS minification and header injection.  
- Ensure PostCSS, Autoprefixer, and CSSNano run correctly.  
- Validate output directory before deployment.  
**Outputs:** `gulpfile.mjs`, build logs, optimized assets in `/out`.

---

### 🚀 4. CI/CD Agent
**Goal:** Guarantee repeatable build and deploy workflows.  
**Responsibilities**
- Maintain `.github/workflows/deploy.yml`.  
- Run `npm run build` → Next.js static export → GitHub Pages deploy.  
- Validate cache headers and Cloudflare configuration.  
**Outputs:** passing CI runs, deployment artifacts, and release notes.

---

### 🧾 5. Docs Agent
**Goal:** Keep developer and contributor documentation current.  
**Responsibilities**
- Update `README.md`, `CONTRIBUTING.md`, `AGENTS.md`.  
- Provide usage examples and command references.  
- Sync with version control and project milestones.  
**Outputs:** human-readable docs in `/docs`.

---

### 🔒 6. Compliance Agent
**Goal:** Enforce repository policies and coding standards.  
**Responsibilities**
- Lint code (`eslint`, `prettier`) and check TypeScript types.  
- Validate accessibility, SEO meta tags, and license headers.  
- Flag large dependencies or unsafe code patterns.  
**Outputs:** CI reports, lint summaries, PR comments.

---

## 🧠 Agent Collaboration Rules

| Action | Responsible Agent | Validation Step |
|--------|--------------------|-----------------|
| Create/modify components | UI Agent | Run `npm run lint` + `npm run build` |
| Change config/build | Architect or Automation Agent | Test local export (`npx serve out`) |
| Deploy to production | CI/CD Agent | GitHub Actions → Pages workflow |
| Update documentation | Docs Agent | Markdown lint + link check |
| Policy checks | Compliance Agent | ESLint + Type check + Security scan |

---

## 🧩 Coding Conventions

- **TypeScript strict mode** enabled.  
- **Tailwind utility-first** styling only—no inline CSS.  
- **Components** placed in `/components` and exported from `index.ts`.  
- **Imports** sorted logically (`react`, then local).  
- **Semantic commits:** `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.  

---

## 🧱 Attribution Header Template

Every new source file should begin with:

```tsx
/**
 * [FileName].tsx
 * Built with Next.js 15 + Tailwind CSS v4 + TypeScript 5
 * © 2025 Kevin Ryan
 */
