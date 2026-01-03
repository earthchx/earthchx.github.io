# 🚀 Personal Portfolio Website

A high-performance, modern personal portfolio website built with **Astro**, **Tailwind CSS v4**, and **Three.js**, powered by the **Bun** runtime.

![Lighthouse Score](https://img.shields.io/badge/Lighthouse-100%2F100-success?style=flat-square)
![Astro](https://img.shields.io/badge/Astro-v5-orange?style=flat-square&logo=astro)
![Bun](https://img.shields.io/badge/Bun-v1.1-black?style=flat-square&logo=bun)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-blue?style=flat-square&logo=tailwindcss)

## ✨ Features

- **⚡️ Blazing Fast Performance:** Optimized for 100/100 Lighthouse score using Astro's island architecture and static site generation (SSG).
- **🎨 Modern UI/UX:** Glassmorphism design, smooth animations, and a fully responsive layout built with Tailwind CSS v4.
- **🧊 Interactive 3D Elements:** Optimized Three.js integration for a seamless, lazy-loaded 3D hero section.
- **📱 Mobile First:** Fully responsive design with optimized touch interactions and layout shifts (CLS).
- **♿️ Accessible:** High contrast ratios and semantic HTML structure (WCAG compliant).
- **🛠 Clean Architecture:** Separation of concerns with data files (`src/data`) and reusable components.

## 🛠 Tech Stack

- **Framework:** [Astro](https://astro.build/)
- **Runtime:** [Bun](https://bun.sh/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **3D Graphics:** [Three.js](https://threejs.org/)
- **Icons:** [Lucide React](https://lucide.dev/) (via Iconify)
- **Fonts:** [Inter](https://fontsource.org/fonts/inter) & [JetBrains Mono](https://fontsource.org/fonts/jetbrains-mono)
- **Deployment:** GitHub Pages (via GitHub Actions)

## 🚀 Getting Started

### Prerequisites

Make sure you have [Bun](https://bun.sh/) installed on your machine.

```bash
# Install Bun
curl -fsSL https://bun.sh/install | bash
```

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/earthchx/personal-website.git
    cd personal-website
    ```

2.  **Install dependencies**
    ```bash
    bun install
    ```

3.  **Start the development server**
    ```bash
    bun run dev
    ```

Open your browser and visit `http://localhost:4321`.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command | Action |
| :--- | :--- |
| `bun run dev` | Starts local dev server at `localhost:4321` |
| `bun run build` | Build your production site to `dist/` |
| `bun run preview` | Preview your build locally, before deploying |
| `bun run astro ...` | Run CLI commands like `astro add`, `astro check` |

## 📂 Project Structure

```text
/
├── public/             # Static assets (favicon, robots.txt)
├── src/
│   ├── components/     # Reusable UI components (Hero, Skills, etc.)
│   ├── data/           # Static data files (Separation of concerns)
│   ├── layouts/        # Page layouts (BaseHead, Navbar, etc.)
│   ├── pages/          # Astro pages (Routes)
│   ├── styles/         # Global styles & Tailwind theme config
│   └── consts.ts       # Site-wide constants (SEO)
├── astro.config.mjs    # Astro configuration
├── tailwind.config.mjs # Tailwind configuration
└── package.json        # Project dependencies
```

## 🚢 Deployment

This project is configured to deploy automatically to **GitHub Pages** using GitHub Actions.

The workflow file is located at `.github/workflows/deploy.yml`. simply push to the `main` branch to trigger a deployment.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.