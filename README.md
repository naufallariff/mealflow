<p align="center">
  <img src="./public/favicon.svg" alt="Mealflow Logo" width="72" height="72" />
</p>

<h1 align="center">Mealflow</h1>

<p align="center">
  <strong>Monthly Staple Grocery Budgeting, Retail-Pack Rounding, Daily Calorie Estimates & Optional 31-Day Meal Scheduling</strong>
</p>

<p align="center">
  <a href="https://react.dev/">
    <img src="https://img.shields.io/badge/React-19-293462?style=for-the-badge&logo=react&logoColor=1CD6CE" alt="React 19" />
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-strict-293462?style=for-the-badge&logo=typescript&logoColor=1CD6CE" alt="TypeScript strict" />
  </a>
  <a href="https://tailwindcss.com/">
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-293462?style=for-the-badge&logo=tailwindcss&logoColor=1CD6CE" alt="Tailwind CSS v4" />
  </a>
  <a href="https://vite.dev/">
    <img src="https://img.shields.io/badge/Vite-Bundler-293462?style=for-the-badge&logo=vite&logoColor=FEDB39" alt="Vite" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-1CD6CE?style=for-the-badge&labelColor=293462" alt="License MIT" />
  </a>
</p>

---

## App Preview (Soft Neo-Brutalism UI)

<div align="center">
  <table>
    <tr>
      <td align="center" valign="top">
        <a href="./docs/screenshots/mobile-dashboard.png">
          <img src="./docs/screenshots/mobile-dashboard.png" alt="Mealflow Mobile Dashboard Preview" width="210" />
        </a>
        <br />
        <sub><strong>Dashboard & Cashier</strong></sub>
      </td>
      <td align="center" valign="top">
        <a href="./docs/screenshots/mobile-planner.png">
          <img src="./docs/screenshots/mobile-planner.png" alt="Mealflow Mobile Planner Preview" width="210" />
        </a>
        <br />
        <sub><strong>Monthly Planner (Rencana)</strong></sub>
      </td>
      <td align="center" valign="top">
        <a href="./docs/screenshots/mobile-calendar.png">
          <img src="./docs/screenshots/mobile-calendar.png" alt="Mealflow Mobile 31-Day Calendar Preview" width="210" />
        </a>
        <br />
        <sub><strong>31-Day Calendar (Kalender)</strong></sub>
      </td>
      <td align="center" valign="top">
        <a href="./docs/screenshots/mobile-catalog.png">
          <img src="./docs/screenshots/mobile-catalog.png" alt="Mealflow Mobile Catalog Preview" width="210" />
        </a>
        <br />
        <sub><strong>Staple Catalog (Katalog)</strong></sub>
      </td>
    </tr>
  </table>
</div>

---

## Design System & Visual Identity

Mealflow uses a **Soft Neo-Brutalism** aesthetic ([docs/DESIGN.md](./docs/DESIGN.md)) built for clarity, warmth, and zero visual clutter:

- **Color Hunt Palette**: Deep Navy (`#293462`), Electric Teal (`#1CD6CE`), Sunburst Yellow (`#FEDB39`), and Crimson Berry (`#D61C4E`) with calibrated **Light & Dark Mode** tokens.
- **Soft, Rounded & Tactile**: Generous rounded surfaces (`16px`–`24px` panels, pill buttons), soft floating shadows, subtle dot-grid texture, and a strict **Anti Card-in-Card** hierarchy.
- **Interactive Onboarding**: First-run guided tour (`OnboardingModal`) explaining app goals, the 4 main menus, and quick-start personas for **Anak Kos**, **Ibu Rumah Tangga**, **Olahragawan / Fitness**, and **Program Diet**.

---

## Overview & Domain Model

Monthly food budgets frequently drift because **consumption portions** differ from **retail market packaging**. Mealflow follows a **Consumption-First Input, Retail-Pack Output** model tailored for Indonesian households, boarding-house residents (*anak kos*), athletes, and dieters ([docs/PRD.md](./docs/PRD.md)):

1. **Dual-Focus Budgeting & Nutrition**: Aggregate expected consumption portions per staple item across a 31-day cycle against a configurable monthly budget (`targetBudget`), while calculating average daily calories and macros (`kkal`, `Protein`, `Karbohidrat`, `Lemak`).
2. **Packaging & Inventory Control**: Round up consumed portions to whole retail packs (`Math.ceil(usedPortions / portionsPerPack)`), compute retail checkout cost vs. consumed value, surface remaining stock value, flag low-utilization packs (`< 50%`), and run **Smart Pantry Auto-Suggest** for cooking oil and basic seasonings.
3. **Optional 31-Day Scheduling (`M1`–`M5`)**: Keep daily meal slot scheduling (`Pagi`, `Siang`, `Malam`) optional and bi-directionally synced with monthly frequency counts.

---

## System Architecture

Mealflow runs **100% client-side (Local-First, Zero-Backend)** with strict separation between pure domain logic, browser I/O services, feature modules, and shared UI primitives. See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) and [docs/ROADMAP.md](./docs/ROADMAP.md).

```text
src/
├── app/         # Root shell (App.tsx) with React.lazy code-splitting
├── domain/      # Pure TS logic (budget-engine, nutrition-engine, pantry-suggestions, calendar-distributor)
├── services/    # localStorage persistence (schema-validated JSON import/export) & WhatsApp list export
├── data/        # Curated Indonesian staple catalog (catalog-items.json) & persona starter templates
├── features/    # Co-located UI modules (onboarding, dashboard, planner, calendar, catalog, layout)
└── shared/      # Brand mark, reusable UI primitives, hooks, types, formatters & Soft Neo-Brutalism tokens
```

---

## Getting Started

```bash
# 1. Clone and enter the repository
git clone https://github.com/naufallariff/mealflow.git
cd mealflow

# 2. Install dependencies
npm ci

# 3. Start the development server
npm run dev

# 4. Verify types, lint, and production build
npx tsc --noEmit && npm run lint && npm run build

# 5. Preview the production bundle locally
npm run preview
```

---

## Contributing & License

- **Contributing**: See [CONTRIBUTING.md](./CONTRIBUTING.md) and [CHANGELOG.md](./CHANGELOG.md) for guidelines, design rules, and PR checklists.
- **License**: Distributed under the **MIT License**. See [LICENSE](./LICENSE) for details.
