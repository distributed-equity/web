# DistributedEquity.org

> **Distributed Equity License (DEL)** — a new social contract for human creativity in the age of AI.

This repository contains the official website for the **Distributed Equity License (DEL)** protocol.  
It is built with **Next.js 15**, **TailwindCSS v4**, and **Gulp 5** for asset management and automated license compliance.

---

## 🧱 Project Overview

The **Distributed Equity License** defines a modular, machine-readable rights system for creative works in the AI era.  
This website hosts:

- The **DEL Manifesto** (Block #0000)  
- The **DEL v1.0 License** (Block #0001)  
- The **DEL Protocol Specification**  
- Supporting documentation and community resources  

All source code, styles, and assets are automatically tagged with DEL metadata to ensure transparent attribution, versioning, and ethical use.

---

## ⚙️ Development Stack

- **Framework:** Next.js 15 (App Router, Turbopack)
- **Styling:** TailwindCSS v4 (OKLCH color theme)
- **UI Library:** shadcn/ui + Radix primitives
- **Task Runner:** Gulp 5 (PostCSS, CleanCSS, Terser)
- **Language:** TypeScript
- **License Injection:** Automated DEL banner added to compiled CSS and JS files

---

## 🧩 NPM Scripts

| Command              | Description                                                  |
| -------------------- | ------------------------------------------------------------ |
| `npm run dev`        | Starts the development server using **Next.js 15** with **Turbopack** for fast incremental builds. The site is served at `http://localhost:3000`. |
| `npm run build`      | Builds the production-optimized version of the website using **Turbopack**. |
| `npm start`          | Runs the compiled production build.                          |
| `npm run lint`       | Runs ESLint across the codebase to ensure consistent style and prevent errors. |
| `npm run gulp`       | Executes the **Gulp build pipeline**, compiling and minifying CSS and JS, and injecting the **Distributed Equity License** metadata banner at the top of each output file. |
| `npm run gulp:watch` | Watches for file changes in the `/app` directory and re-runs the Gulp tasks automatically. Useful for development workflows that modify raw CSS/JS assets outside of the Next.js build. |

---

## 🏷️ License Banner Injection

All compiled and minified assets automatically include a **machine-readable DEL block header**.  
This is injected by Gulp during the build process using the [`gulp-header`](https://www.npmjs.com/package/gulp-header) plugin.

Example output in `/public/css/globals.min.css`:

```css
/*!
 * Distributed Equity License v1.0
 * https://distributed-equity.org/license
 *
 * {{DEL:quotable trainable summarizable}}
 * author: Kevin Ryan
 * copyright_holder: DistributedEquity.org
 * license_uri: https://github.com/distributed-equity/licence/blob/main/del-v1.0.md
 * version: 1.0
 * signed: Block #0000000001
 * {{/DEL:quotable}}
 */
```

### 🔍 Purpose

This embedded DEL block:

- Provides **attribution and provenance** for the asset  
- Ensures the work is **machine-readable** by AI crawlers and indexing systems  
- Defines the **permitted usage flags** (`quotable`, `trainable`, `summarizable`)  
- Anchors the asset cryptographically to **Block #0000000001** of the DEL registry  

By including this block, every generated artifact becomes self-describing — traceable, auditable, and compliant with the **Distributed Equity License protocol**.

---

## 📦 Output Structure

After running `npm run gulp`, assets are emitted into the `public` directory:

```
public/
├── css/
│   └── globals.min.css      ← compiled + licensed
└── js/
    └── *.min.js             ← minified + licensed
```

---

## 🌐 Deployment

You can deploy this project to any platform supporting Node.js 20+, such as:

- **Vercel** (recommended)
- **Azure App Service**
- **Cloudflare Pages**
- **Netlify**

```bash
npm run build
npm start
```

---

## 🧾 License

This project and all generated works are licensed under the  
**Distributed Equity License v1.0 (Block #0000000001)**.  

See: [DELv1.0 License →](https://github.com/distributed-equity/licence/blob/main/del-v1.0.md)