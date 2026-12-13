# Mebit Dereje — Personal Portfolio

[![Deploy to GitHub Pages](https://github.com/mebitdereje/mebit-dereje-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/mebitdereje/mebit-dereje-portfolio/actions/workflows/deploy.yml)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org)
[![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-cyan?logo=tailwindcss)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-black?logo=framer)](https://framer.com/motion)

A modern, fully responsive personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

**Live Demo →** https://mebitdereje.github.io/mebit-dereje-portfolio/

---

## ✨ Features

- 🌙 **Dark theme** with indigo/cyan accent palette
- 🎬 **Framer Motion** animations — scroll-triggered, staggered, and spring-based
- ⌨️ **Type animation** for cycling profession titles in the Hero
- 🎯 **Animated skill bars** with real proficiency levels
- 📅 **Expandable timeline** cards for Experience and Education
- 🔍 **Project filter** by category (Web App / Mobile App)
- 🐙 **GitHub section** with contribution grid, language chart, and featured repos
- 📬 **Contact form** with client-side validation
- 📱 **Fully responsive** — mobile, tablet, desktop
- ♿ **Accessible** labels, semantic HTML, focus styles
- ⚡ **Performance** — code-split vendor & animation chunks
- 🔧 **SEO** meta tags + Open Graph + Twitter Card
- 🚀 **GitHub Pages** deployment via GitHub Actions

---

## 🗂 Project Structure

```
mebit-dereje-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/            # Reusable UI: SectionHeader, TechBadge, AnimatedCounter
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── GitHub.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js   ← Edit all content here
│   ├── hooks/
│   │   └── useScrollAnimation.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .github/
│   └── workflows/
│       └── deploy.yml         ← GitHub Actions CI/CD
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Local Development

```bash
# 1. Clone the repo
git clone https://github.com/mebitdereje/mebit-dereje-portfolio.git
cd mebit-dereje-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The dev server runs at `http://localhost:5173`.

---

## ✏️ Personalisation

All content lives in one file: **`src/data/portfolioData.js`**

Edit these exported objects:

| Export           | What it controls                              |
|------------------|-----------------------------------------------|
| `personalInfo`   | Name, bio, email, links, profile image path   |
| `skillCategories`| All skill groups and proficiency levels       |
| `experiences`    | Work history timeline cards                   |
| `projects`       | Portfolio grid items                          |
| `education`      | Academic & certification timeline             |
| `githubData`     | GitHub stats, languages, featured repos       |
| `socialLinks`    | Footer and contact social links               |
| `navLinks`       | Navigation bar links                          |

### Adding a Profile Photo

1. Add your photo to `public/images/profile.jpg`
2. In `portfolioData.js` set:
   ```js
   profileImage: '/images/profile.jpg',
   ```

### Updating the GitHub Base Path

In `vite.config.js`:
```js
base: '/your-repo-name/',
```
Use `'/'` if you're deploying to a custom domain.

---

## 🏗 Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

Preview the production build locally:
```bash
npm run preview
```

---

## 🚢 Deployment to GitHub Pages

### Automatic (recommended)

1. Push your code to the `main` branch of a GitHub repository.
2. Go to **Settings → Pages → Source** and choose **GitHub Actions**.
3. The `.github/workflows/deploy.yml` workflow will build and deploy automatically on every push.

Your site will be live at:
```
https://<your-username>.github.io/<repo-name>/
```

### Manual

```bash
npm run deploy
```

This builds the project and pushes the `dist/` folder to the `gh-pages` branch.

---

## 🛠 Tech Stack

| Technology      | Purpose                        |
|----------------|-------------------------------|
| React 18       | UI component framework         |
| Vite 5         | Build tool & dev server        |
| Tailwind CSS 3 | Utility-first styling          |
| Framer Motion  | Animations & transitions       |
| Lucide React   | Icon library                   |
| react-type-animation | Hero typing effect       |

---

## 📄 License

MIT © [Mebit Dereje](https://github.com/mebitdereje)

---

> Built with ❤️ by Mebit Dereje
