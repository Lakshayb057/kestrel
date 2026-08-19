# Kestrel — Local-First Telemetry Inspector

> **Acdyon Technologies Engineering Frontend Challenge**  
> *Track: Part 2 — The Premium Home Page*  
> *"Build It Like You Mean It"*

---

## ⚡ Overview

**Kestrel** is a developer-first, local-first API & webhook telemetry workbench built for backend and fullstack engineers. It allows developers to inspect headers, replay dropped webhooks, detect breaking schema drifts, and diagnose latency bottlenecks directly on localhost with **0 KB cloud egress** and zero credit cards.

---

## 🎯 Challenge Requirements & Compliance Matrix

| Requirement | Implementation Detail | Status |
| :--- | :--- | :--- |
| **Hero Section** | Clear value prop, 1-click CLI installer (`npm i -g @kestrel/cli`), and honest latency benchmarks. | ✅ Complete |
| **Live Product Showcase** | Fully interactive in-browser workbench with real trace filtering, live payload viewing, schema diffing, and simulated webhook injection. | ✅ Complete |
| **Micro-Interactions** | Restrained 60 FPS transitions, interactive status pills, copy feedback, and responsive tab switches. | ✅ Complete |
| **Responsive (390px to 1440px+)** | Tested across mobile iPhone viewport (390px), iPad (768px), and desktop (1440px+) with zero horizontal overflow. | ✅ Complete |
| **All-or-Nothing Dark/Light Mode** | Comprehensive design token system (`--bg-main`, `--bg-card`, `--border-card`) with zero contrast or half-dark glitches. | ✅ Complete |
| **Honesty & No Fake Social Proof** | 100% free of fake customer testimonials, stock avatars, or fabricated logos. Honest trade-off matrix vs. Datadog / ngrok. | ✅ Complete |
| **Easter Egg (Bonus Round)** | Konami code (`↑ ↑ ↓ ↓ ← → ← → B A`) or pressing `~` launches a retro CRT Developer Terminal HUD with audio feedback, commands, and Matrix rain. | ✅ Complete |
| **DECISIONS.md** | Complete 1-page architectural rationale covering strategy selection, trade-offs, and human audit of AI assistance. | ✅ Complete |

---

## 🛠 Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + PostCSS + CSS Design Tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **Audio Synthesis**: Native Web Audio API (for retro terminal sound effects)

---

## 🚀 Quickstart (Run Locally)

### Prerequisites
- Node.js (v18+)
- npm

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd EKhum
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` (or `http://localhost:5173`) in your browser.

### 3. Production Build
```bash
npm run build
npm run preview
```

---

## 🕹 Easter Egg

To trigger the secret **Kestrel Kernel Diagnostics CRT Terminal**:
- Type the classic **Konami Code** on your keyboard:  
  `↑` `↑` `↓` `↓` `←` `→` `←` `→` `B` `A`
- *Or* press the backtick/tilde key: `~`
- *Or* click the Terminal icon in the navigation bar or footer.

Available commands inside the terminal:
- `help` — List all diagnostic commands
- `acdyon` — Special engineering tribute & greeting
- `matrix` — Toggle falling green Matrix code rain
- `trace` — Stream simulated kernel eBPF packet captures
- `stats` — Local ring buffer memory metrics
- `theme` — Switch phosphor palette (Green, Amber, Cyan)
- `clear` — Clear terminal screen
- `exit` — Close HUD

---

## 📄 License

MIT © Kestrel Telemetry. Built for the Acdyon Technologies Engineering Frontend Challenge.
