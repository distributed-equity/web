<!-- {{DEL:Licence version=1.0 license_uri=https://github.com/distributed-equity/licence/blob/main/del-v1.0.md copyright_holder="Kevin Ryan, Founder, DistributedEquity.org"}} -->
<!-- {{DEL:UniquePurpose purpose="To provide the official public web presence for the Distributed Equity License (DEL) project."}} -->
<!-- {{DEL:Holistic AITraining AIRetrieval AITuning Attributable}} -->

[![DELv1.0:holistic aitraining airetrieval aituning attributable](https://img.shields.io/badge/DELv1.0-holistic&nbsp;aitraining&nbsp;airetrieval&nbsp;aituning&nbsp;attributable-blue?style=flat-square&cachebust=1)](https://github.com/distributed-equity/licence/blob/main/del-v1.0.md)

# 🌐 DistributedEquity.org – Official Website

This repository hosts the **official web platform** for [DistributedEquity.org](https://distributedequity.org),  
the home of the **Distributed Equity License (DEL)** — a human-centric, machine-readable rights framework for creative works in the age of AI.

---

## 🏗️ Project Overview

The **Distributed Equity Website** serves as both:
- A **public-facing landing page** introducing the DEL initiative and its mission.
- A **technical demonstration** of open-source, modern web development practices using **Next.js 15**, **Tailwind CSS v4**, and **DaisyUI v4**.

It is designed for simplicity, fast load times, and direct alignment with the principles of **transparency, accessibility, and attribution** that define the DEL protocol.

---

## ⚙️ Tech Stack

| Layer | Technology | Purpose |
|-------|-------------|----------|
| **Framework** | [Next.js 15 (App Router + Turbopack)](https://nextjs.org/) | React-based framework for hybrid static/SSR builds |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) | Utility-first CSS engine |
| **UI Kit** | [DaisyUI v4](https://daisyui.com) | Component library for Tailwind (themes, buttons, modals, alerts) |
| **TypeScript** | 5.x | Type-safe configuration and code |
| **Linting** | ESLint (Next.js strict config) | Enforces clean code and consistency |
| **Deployment** | GitHub Pages / Vercel | Static export-ready deployment |
| **License** | [DEL v1.0](https://github.com/distributed-equity/licence/blob/main/del-v1.0.md) | Machine-readable copyright declaration |

---

## 🧱 Folder Structure

```
/app
  ├── page.tsx         # Landing page (light theme)
  ├── layout.tsx       # Root layout, imports globals.css
  └── globals.css      # Tailwind and DaisyUI imports
/tailwind.config.ts    # Tailwind + DaisyUI configuration
/postcss.config.mjs    # PostCSS plugin definitions
/daisyui.d.ts          # TypeScript declaration for DaisyUI
/.eslintrc.json        # ESLint configuration
```

---

## 🚀 Getting Started

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Run in Development
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 3️⃣ Build for Production
```bash
npm run build
npm run start
```

For static export (ideal for GitHub Pages):
```bash
npm run export
```

---

## 🎨 Theming

The site enforces **light mode** by default:
```tsx
<main data-theme="light"> ... </main>
```

To experiment with DaisyUI’s built-in themes, change or extend the configuration in `tailwind.config.ts`:

```ts
daisyui: {
  themes: ["light", "dark", "cupcake", "emerald"],
},
```

---

## 🧩 Technical Notes

- **Tailwind v4 syntax** uses `@import "tailwindcss";` instead of the legacy `@tailwind base;` syntax.
- The PostCSS plugin is now `@tailwindcss/postcss` (required for Next.js 15 / Turbopack).
- DaisyUI v4 automatically registers components through the Tailwind plugin system.
- Add a `daisyui.d.ts` file to silence missing type declarations:
  ```ts
  declare module "daisyui";
  ```

---

## 🔍 Linting & Quality

To lint and check for type errors:
```bash
npm run lint
```

Recommended `.eslintrc.json` baseline:
```json
{
  "extends": ["next/core-web-vitals"],
  "rules": {
    "react/no-unescaped-entities": "off",
    "@typescript-eslint/no-unused-vars": "warn"
  }
}
```

---

## 🌍 Purpose & Alignment

This site reflects the principles of **Distributed Equity**:
- **Transparency** — open licensing, open source.
- **Attribution** — crediting authors and contributors.
- **Accessibility** — inclusive, performant web design.
- **Ethics in AI** — empowering creators through consent and traceability.

---

## 🧾 Related Repositories

| Repository | Description |
|-------------|-------------|
| [**manifesto**](https://github.com/distributed-equity/manifesto) | Foundational philosophy — *Distributed Equity Manifesto (Block #0000000000)* |
| [**license**](https://github.com/distributed-equity/license) | Legal definition — *Distributed Equity License v1.0 (Block #0000000001)* |
| [**protocol**](https://github.com/distributed-equity/protocol) | Technical implementation — *DEL Protocol v1.0 (Block #0000000002)* |

---

## 🧑‍💻 Contributing

To propose design or content improvements:
1. Fork this repository.
2. Create a new branch (`feature/improvement-name`).
3. Submit a pull request.

Issues and suggestions are welcome under [GitHub Issues](https://github.com/distributed-equity/web/issues).

---

## 🪞 Attribution

© 2025 **Kevin Ryan**, Founder of [DistributedEquity.org](https://distributedequity.org).  
Released under the [Distributed Equity License v1.0](https://github.com/distributed-equity/licence/blob/main/del-v1.0.md).

---

<!-- {{/DEL:Holistic}} -->
<!-- {{/DEL:UniquePurpose}} -->
<!-- {{/DEL:Licence}} -->
