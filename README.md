<div align="center">

# ✦ Vihaan Shah — Personal Portfolio & Web Hub

**A dark, neon-glass personal corner of the internet — built from scratch instead of renting a template.**

[![Live Site](https://img.shields.io/badge/Live-vihaanlabs.workers.dev-35e8ce?style=for-the-badge&logo=cloudflare&logoColor=050b19)](https://linktree-replica.vihaanlabs.workers.dev/)
[![Portfolio](https://img.shields.io/badge/Page-Portfolio-0e192f?style=for-the-badge&labelColor=050b19)](https://linktree-replica.vihaanlabs.workers.dev/portfolio/)
[![GitHub](https://img.shields.io/badge/GitHub-shahvihaan21-181717?style=for-the-badge&logo=github)](https://github.com/shahvihaan21)

</div>

---

## 💡 The Idea

Most people start with a generic link-in-bio page. This project started with a slightly more stubborn question:

> **Why borrow someone else's grid when you can design and ship your own?**

What began as a simple **Linktree Replica** evolved into a full dark-themed personal portfolio — zero frontend frameworks, zero third-party CDNs, self-hosted typography, and a bento-grid layout built to showcase what I'm learning and building across **Business, Technology, Analytics, and Investing**.

---

## ✨ What's Inside

### 1. Portfolio Dashboard (`/`)
- **Persistent Sidebar & Scroll-Spy** — Smooth section navigation (`Home`, `Projects`, `Skills`, `About`, `Links`, `Contact`) with live active-section tracking (`src/home.js`).
- **Hero & At a Glance** — Blended portrait framing, quick-glance highlights (`Hands-on`, `BBA`, `Business-Tech`, `2027`).
- **Projects Showcase** — Direct cards for:
  - **[AirKeys](https://github.com/shahvihaan21/AirKeys)** — *Python • Windows* — Use your laptop keyboard wirelessly with compatible devices over BLE.
  - **[Portfolio App](https://github.com/shahvihaan21/Portfolio-Android)** — *Android* — Mobile companion for projects and links.
  - **[Linktree Replica](https://linktree-replica.vihaanlabs.workers.dev/)** — *Web* — This very hub.
- **Skills Grid** — `Python`, `Pandas`, `Excel`, `GitHub`, `Web & App`, and `AI & LLMs`.
- **Direct Links & Contact** — Quick access to GitHub, LinkedIn, Instagram, Resume (`Assets/resume.pdf`), and direct email.

### 2. Deep-Dive Portfolio (`/portfolio/`)
- Story & background as a Second Year **BBA student at Parul University, Vadodara**.
- Experience in international virtual exchange, student coordination, and local AI interfaces with Ollama.
- Interactive **Certifications Grid + Accessible Lightbox** (`Esc` / click-outside / focus-trap support).

---

## 🛡️ Built Lean & Locked Down

No React, no Tailwind, no npm runtime bloat — just clean HTML, CSS, and vanilla JS deployed on **Cloudflare Workers Static Assets**:

- **Zero External Runtime Requests:** Self-hosted `Inter` `.woff2` fonts and local SVG/PNG assets (`img-src 'self' data:`, `font-src 'self'`).
- **Strict Security Headers (`_headers`):** Enforces `Content-Security-Policy` (`script-src 'self'`, `style-src 'self'`, `frame-ancestors 'none'`), `HSTS`, `COOP`, `CORP`, and `X-Content-Type-Options: nosniff`.
- **Edge HTTPS Enforcement (`src/worker.js`):** Redirects plaintext `http://` traffic to `https://` (`301`) before serving static assets.
- **Clean Packaging (`.assetsignore`):** Keeps `.git/`, `wrangler.jsonc`, `server.bat`, and repo docs out of public deployment.

---

## 🗂️ Repository Map

```text
Linktree_Replica/
├── Assets/
│   ├── favicons/            # VS monogram favicons & app icons
│   ├── fonts/               # Self-hosted Inter & Sora .woff2 fonts
│   ├── images/              # Portrait, brand marks & certification images
│   └── resume.pdf           # Printable resume
├── portfolio/
│   ├── index.html           # Deep-dive bio & certifications page
│   ├── portfolio.css
│   └── portfolio.js         # Accessible certification lightbox
├── src/
│   ├── home.js              # Sidebar scroll-spy & active state
│   ├── styles.css           # Dark neon-glass theme & responsive layout
│   ├── worker.js            # Cloudflare Worker HTTP -> HTTPS redirect
│   ├── script.js
│   └── site-data.js
├── index.html               # Main portfolio dashboard
├── _headers                 # Cloudflare security headers (CSP, HSTS, CORP)
├── .assetsignore            # Excludes dev/git files from live deploy
├── wrangler.jsonc           # Cloudflare Workers Static Assets config
└── server.bat               # Windows local HTTP helper
```

---

## ⚡ Run Locally

```bash
git clone https://github.com/shahvihaan21/Linktree_Replica.git
cd Linktree_Replica
python -m http.server 8000
```

Open `http://localhost:8000` in your browser (or run `npx wrangler dev` to test Worker redirects and `_headers` locally).

---

## 👤 About Vihaan

Second-year **BBA student at Parul University, Vadodara**, exploring where **Business, Investing, Data Analytics, and Technology** intersect. Still early in the journey — building things, breaking things, and documenting the process along the way.

- **Live:** https://linktree-replica.vihaanlabs.workers.dev/
- **Portfolio:** https://linktree-replica.vihaanlabs.workers.dev/portfolio/
- **GitHub:** https://github.com/shahvihaan21
- **LinkedIn:** https://www.linkedin.com/in/vk-shah-6947863a5
- **Email:** shahvihaan39@gmail.com

---

<div align="center">
  <sub>Built with curiosity, late-night iteration, and vanilla web fundamentals. © 2026 Vihaan Shah</sub>
</div>
