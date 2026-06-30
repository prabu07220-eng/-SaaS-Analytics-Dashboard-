<<<<<<< HEAD
# Pulse — SaaS Analytics Dashboard

A SaaS analytics dashboard with revenue and user growth tracking, a customer transactions table, and a Cmd+K command palette — built with React, Vite, Tailwind CSS, and Recharts.

## Internship submission details

Field  Value

Name - Prabu T .
Domain - frontend development .
Intern ID-  CITS4941.
Project Name  - SaaS Analytics Dashboard .
Project Scope -  A frontend analytics dashboard simulating a SaaS company's metrics: revenue, MRR, active users, and churn over selectable time ranges, with a revenue-by-plan breakdown, a searchable/sortable customer transactions table, and a keyboard-driven command palette for navigation. 

## Features

- **KPI cards** — Revenue, MRR, Active Users, Churn Rate, each with a 14-point sparkline and a period-over-period delta (color-aware: for churn, a *decrease* is shown as positive)
- **Time range selector** — 7D / 30D / 90D / 12M, recomputes every metric and chart
- **Growth chart** — toggle between Revenue and Users on the same area chart
- **Revenue by plan** — donut breakdown across Starter / Pro / Enterprise
- **Customers view** — full transactions table: search, status filter, sortable columns
- **Cmd+K command palette** — jump between views, switch the chart metric, change the time range, or refresh, all from the keyboard (⌘K / Ctrl+K)
- Sidebar + topbar layout, collapsing to icon-only sidebar on small screens

## Tech stack

React 18 · Vite · Tailwind CSS · Recharts · Lucide icons

## Getting started

```bash
npm install
npm run dev
```

```bash
npm run build      # production build → dist/
npm run preview    # preview the production build locally
```

## Design & engineering notes

- **No public API for fake SaaS metrics exists** (unlike crypto or product data), so this project generates its own dataset with a seeded pseudo-random generator (`mulberry32`). The numbers are deterministic — reload the page and revenue, users, and transactions are exactly the same — rather than re-randomizing on every load, which would make the dashboard feel inconsistent across demos and screenshots.
- **Command palette as the signature feature.** Dashboards in this space (Linear, Vercel, Raycast) lean on Cmd+K navigation; this implements the same pattern — fuzzy filtering, arrow-key navigation, Enter to run — over a small action registry rather than hardcoding it to one feature.
- **MRR is a simplified annualization** of revenue in the selected window (`revenue / (rangeDays / 30)`), not a real subscription-billing MRR calculation — labeled as such in this README since it's simulated data, not a real billing system.
- **Direction-aware deltas.** Each KPI card takes a `goodDirection` ('up' or 'down') so churn correctly renders a decrease in green instead of every metric assuming "up is good."

## Screenshots

_Add 2–3 screenshots here after running locally — e.g. the Overview page, the command palette open, and the Customers table._

## Note on data

All metrics, customers, and transactions are synthetically generated for demonstration purposes. No real company, customer, or financial data is used.
=======
# -SaaS-Analytics-Dashboard-
>>>>>>> 525ab3b1cc643b6cf60c2c0b8f59230994fd740c
