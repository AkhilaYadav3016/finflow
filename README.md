# FinFlow — React Finance Dashboard

A production-grade Finance Dashboard built with **React + JavaScript**, using **Recharts** for visualizations and **Lucide React** for icons. Fully self-contained with no backend required.

---

## Project Structure

```
finflow/
├── public/
│   └── index.html
├── src/
│   ├── context/
│   │   └── AppContext.js        ← Global state (useReducer + Context API)
│   ├── data/
│   │   └── seedData.js          ← 48 seed transactions + category colors
│   ├── utils/
│   │   └── helpers.js           ← Formatting, filtering, grouping utils
│   ├── components/
│   │   ├── Sidebar.js           ← Navigation, role switcher, theme toggle
│   │   ├── Topbar.js            ← Header, period selector, theme button
│   │   ├── Dashboard.js         ← Dashboard page wrapper
│   │   ├── SummaryCards.js      ← 4 animated summary metric cards
│   │   ├── Charts.js            ← TrendChart, SpendingDonut, MonthlyBar, StackedChart
│   │   ├── Transactions.js      ← Full transaction table with filter/sort/search
│   │   ├── Insights.js          ← Insights page with health metrics
│   │   ├── TransactionModal.js  ← Add/Edit transaction modal
│   │   └── Toast.js             ← Toast notification system
│   ├── App.js                   ← Root layout, page routing
│   ├── index.js                 ← React entry point
│   └── index.css                ← Global styles, CSS variables (dark/light themes)
└── package.json
```

---

## Setup & Running

### Prerequisites
- Node.js 16+ and npm

### Install & Start

```bash
cd finflow
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

---

## Features

### Dashboard Overview
- **4 Summary Cards** — Total Balance, Income, Expenses, Savings Rate with animated entry
- **Line Chart** — Income vs Expenses trend (Recharts)
- **Donut/Pie Chart** — Spending breakdown by category with center label
- **Bar Chart** — Monthly net cash flow (green = surplus, red = deficit)

### Transactions Page
- Full sortable table with Date, Description, Category, Type, Amount
- **Live search** — filters by description or category as you type
- **Dropdown filters** — by type (income/expense) and category
- **Sort** — by date or amount (asc/desc toggle)
- **Admin** — Edit and Delete buttons per row

### Role-Based UI
| Role   | Can view | Can add | Can edit | Can delete |
|--------|----------|---------|----------|------------|
| Admin  | ✅        | ✅       | ✅        | ✅          |
| Viewer | ✅        | ❌       | ❌        | ❌          |

Switch roles from the sidebar dropdown. Role persists via `localStorage`.

### Insights Page
- **Top Spending Category** — with proportional progress bars
- **Monthly Comparison** — current vs previous month with bar visualization
- **Financial Health Gauges** — Savings rate, Rent/Income ratio, Food/Income ratio
- **Observations** — Auto-generated tips based on your data
- **Stacked Bar Chart** — Multi-category expenses over time

### Dark / Light Mode
- Two toggle points: sidebar pill switch + topbar sun/moon icon button
- CSS custom properties drive all theme colors (20+ variables)
- Preference saved in `localStorage` and restored on page load
- Recharts colors adapt automatically on theme switch

### State Management
- **React Context + useReducer** — single `AppContext` with typed actions
- **localStorage persistence** — transactions, role, and theme survive refresh
- **Period selector** — filter all views to last 3, 6, or 12 months

### Export
- **CSV export** — one-click download of all transactions

---

## Tech Stack

| Tool             | Purpose                          |
|------------------|----------------------------------|
| React 18         | UI framework                     |
| Context + useReducer | State management             |
| Recharts         | Line, Bar, Pie, Stacked charts   |
| Lucide React     | Icon set                         |
| DM Serif Display | Display / heading font           |
| DM Sans          | Body / UI font                   |
| localStorage     | Data & preference persistence    |

---

## Seed Data

48 realistic transactions spanning **Nov 2025 – Apr 2026** across 12 categories:
Salary, Freelance, Rent, Food & Dining, Transport, Entertainment, Healthcare, Education, Shopping, Utilities, Investment, Other.
