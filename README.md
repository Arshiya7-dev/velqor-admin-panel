# Velqor Admin Panel

<p align="center">
  <img src="https://img.shields.io/badge/Velqor-Admin%20Panel-3B82F6?style=for-the-badge" alt="Velqor Admin Panel" />
</p>

<p align="center">
  A modern, responsive, and feature-rich admin dashboard built with Next.js, React, Material UI, and Zustand.
</p>

<p align="center">
  <a href="https://velqor-admin-panel.netlify.app">
    <img src="https://img.shields.io/badge/🚀_LIVE_DEMO-Visit_Website-2563EB?style=for-the-badge" alt="Live Demo" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.5.1-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Material_UI-v9-007FFF?style=flat-square&logo=mui&logoColor=white" alt="Material UI" />
  <img src="https://img.shields.io/badge/Zustand-State_Management-443E38?style=flat-square" alt="Zustand" />
  <img src="https://img.shields.io/badge/Supabase-Backend_Integration-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=flat-square&logo=netlify&logoColor=white" alt="Netlify" />
</p>

---

## 📌 Overview

**Velqor Admin Panel** is a modern admin dashboard designed to provide a clean, intuitive, and responsive interface for managing different business operations.

The project focuses on reusable components, organized layouts, responsive navigation, and data-rich dashboard interfaces.

Built with the Next.js App Router and Material UI, Velqor combines a polished user interface with a scalable frontend architecture.

## ✨ Features

- **Modern Dashboard:** A clean overview of business metrics and analytics.
- **Multiple Dashboard Pages:** Dedicated dashboards for SaaS Revenue, HR & Payroll, Clinic, Logistics, and Project Operations.
- **eCommerce Management:** Product, product details, and order management interfaces.
- **Application Pages:** Email, Chat, Calendar, and Kanban interfaces.
- **Responsive Layout:** Adaptable navigation and layouts for desktop, tablet, and mobile screens.
- **Reusable Components:** Shared UI components for consistent design and easier maintenance.
- **State Management:** Zustand for managing application state.
- **Custom UI:** Material UI components, icons, and theming.
- **Supabase Integration:** Supabase client integration for application services.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | Component-based user interface |
| JavaScript (ES6+) | Application development |
| Material UI (MUI) | UI components and design system |
| Emotion | CSS-in-JS styling |
| Zustand | State management |
| Supabase | Backend service integration |
| Recharts | Data visualization |
| Tailwind CSS | Utility-first styling when needed |
| Netlify | Deployment and hosting |
| Git & GitHub | Version control and source code hosting |

## 📸 Screenshots

### Main Dashboard

<p align="center">
  <img src="./screenshots/dashboard.png" alt="Velqor Admin Panel Dashboard" width="100%" />
</p>

### eCommerce

<p align="center">
  <img src="./screenshots/products.png" alt="Products Page" width="48%" />
  <img src="./screenshots/product-details.png" alt="Product Details Page" width="48%" />
</p>

<p align="center">
  <img src="./screenshots/orders.png" alt="Orders Page" width="100%" />
</p>

---

## 🚀 Getting Started

Follow these steps to run Velqor Admin Panel locally.

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- Yarn
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Arshiya7-dev/velqor-admin-panel.git
```

**2. Navigate to the project directory**

```bash
cd velqor-admin-panel
```

**3. Install dependencies**

```bash
yarn install
```

**4. Configure environment variables**

Create a `.env.local` file in the project root and add your Supabase configuration:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your own Supabase project credentials.

**5. Start the development server**

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```text
velqor-admin-panel/
│
├── public/
│   └── ...
│
├── screenshots/
│   ├── dashboard.png
│   ├── products.png
│   ├── product-details.png
│   └── orders.png
│
├── src/
│   ├── app/
│   │   ├── (dashboard)/
│   │   ├── apps/
│   │   ├── pages/
│   │   └── ...
│   │
│   ├── components/
│   ├── stores/
│   ├── theme/
│   └── ...
│
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── yarn.lock
└── README.md
```

*Note: The structure above is a simplified overview of the project.*

## 🌐 Deployment

Velqor Admin Panel is deployed on **Netlify** and connected to its GitHub repository.

Every push to the `main` branch triggers an automatic production deployment.

**Live Website:** [https://velqor-admin-panel.netlify.app](https://velqor-admin-panel.netlify.app)

## 🔐 Environment Variables

The following environment variables are required for Supabase integration:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |

**Important:** Never commit your `.env.local` file or private credentials to GitHub.

## 👨‍💻 Author

**Arshiya Hasani**

- GitHub: [@Arshiya7-dev](https://github.com/Arshiya7-dev)

---

<p align="center">
  Built with ❤️ using Next.js, React, and Material UI.
</p>

<p align="center">
  <a href="https://velqor-admin-panel.netlify.app">
    <strong>Explore Velqor Admin Panel →</strong>
  </a>
</p>
