# 🌿 EcoPulse — Translate Carbon to Consciousness

> Bridge the gap between climate data and emotion. Transform climate anxiety into empowered agency.

![EcoPulse Banner](https://img.shields.io/badge/EcoPulse-v1.0-00f2fe?style=for-the-badge&logo=leaf&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 🌍 What is EcoPulse?

**EcoPulse** is a web application that helps individuals track, understand, and reduce their carbon footprint by translating cold metrics into relatable stories, a **living digital ecosystem avatar**, and gamified collective action.

Most carbon calculators spit out a cold number like *"14.2 tons of CO₂"* that fails to trigger emotional investment. EcoPulse converts that number into a **living tree that grows or withers** based on your daily habits.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌍 **Interactive Onboarding** | 7-step lifestyle assessment calculates your real carbon footprint |
| 🌳 **Living Avatar** | Dynamic SVG tree ecosystem — leaves sprout or fall based on your vitality score |
| 🥗 **Daily Eco Wins** | Log daily habits that heal your avatar and reduce CO₂ |
| ✅ **Action Engine** | Tiered (Micro/Medium/Macro) habit stacking cards with real impact data |
| 🗺️ **Community Pulse Map** | Animated canvas map showing local eco-pods and collective offsets |
| ☀️🌑 **Light & Dark Themes** | Full theme toggle with smooth CSS variable transitions |
| 👤 **Profile & Settings** | Simulated login, eco preferences (zip, household size, focus area) |
| 🔄 **Reset Flow** | Custom confirmation toast to restart onboarding cleanly |
| 💾 **Local Persistence** | Full state saved to `localStorage` — no backend needed |

---

## 🚀 Live Demo

**GitHub Pages:** [https://roopasri29.github.io/doublegum](https://roopasri29.github.io/doublegum)

---

## 🛠️ Tech Stack

- **HTML5** — Semantic structure, ARIA accessibility (WCAG 2.1 AA)
- **Vanilla CSS3** — CSS custom properties, glassmorphism, keyframe animations
- **Vanilla JavaScript** — No frameworks, no dependencies
- **Google Fonts** — Inter + Outfit typefaces
- **Canvas API** — Community Pulse Map with ripple animations
- **SVG** — Programmatic leaf engine with physics-based fall animation

---

## 🧑‍💻 Run Locally

```bash
# Clone the repo
git clone https://github.com/roopasri29/doublegum.git
cd doublegum

# Option 1: Python simple server
python -m http.server 8080

# Option 2: Open directly in browser
# Just open index.html in any modern browser
```

Then open [http://localhost:8080](http://localhost:8080)

---

## 🌱 How the Living Avatar Works

The **Ecosystem Vitality Score** (0–100) controls:

| Health | State | Sky | Tree | Leaves |
|---|---|---|---|---|
| 80–100 | 🌿 Thriving | Deep blue night | Full & green | 36 lush leaves + flowers + birds |
| 50–79 | ⚠️ Vulnerable | Dusk purple | Healthy | 18–28 leaves |
| 25–49 | 🔥 Degraded | Amber haze | Stressed | 9–18 amber leaves |
| 0–24 | 💀 Critical Danger | Red smoky | Bare | 0–9 grey leaves + soil cracks |

Leaves **sprout** with a spring animation when you log wins, and **drift down** with realistic physics when vitality drops.

---

## 📁 Project Structure

```
ecopulse/
├── index.html     # Full SPA — all sections, modals, SVG avatar
├── styles.css     # Design system — dark/light themes, animations
└── app.js         # All logic — state, leaf engine, canvas map, auth
```

---

## 🎯 Target Audience

- **The Anxious Idealist** — wants to help but feels overwhelmed
- **The Busy Parent** — needs frictionless eco-tracking
- **The Data Nerd** — loves metrics but needs emotional grounding

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

*Built with 💚 to save the biosphere.*
