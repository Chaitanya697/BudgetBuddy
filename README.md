# BudgetBuddy: Personal Finance Tracker

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

A full-stack budgeting app: create an account, log income and expenses by category, and see your balance, savings rate and spending breakdown for any period.

## Features

- **Accounts:** register and log in (Passport local strategy, scrypt-hashed passwords, sessions stored in PostgreSQL). The API never returns password hashes.
- **Transactions:** add, edit, delete and search income and expense entries with category, date and note. Input is validated with Zod and users can only see and change their own data.
- **Dashboard:** balance, income, expenses and savings-rate cards plus an expense-by-category chart (Chart.js), all for the selected period: this month, last month, last 3 months, this year or all time.
- **Reports and settings** pages; client-side protected routes.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix), TanStack Query, Wouter, Chart.js |
| Backend | Node.js, Express, Passport, express-session + connect-pg-simple |
| Database | PostgreSQL via Drizzle ORM (`shared/schema.ts`) |

## Getting started

Requires Node.js 20+ and a PostgreSQL database.

```bash
npm install
cp .env.example .env      # set DATABASE_URL and SESSION_SECRET
npm run db:push           # create the tables
npm run dev               # http://localhost:5000, with hot reload
```

Production build:

```bash
npm run build
npm start
```

`SESSION_SECRET` is required in production. Set `PORT` to use a port other than 5000. Session cookies are marked secure automatically when the app is served over HTTPS.

| Script | Purpose |
|---|---|
| `npm run dev` | Express + Vite dev server |
| `npm run build` | Build the client to `dist/public` and bundle the server to `dist/index.js` |
| `npm start` | Run the production build |
| `npm run check` | Type-check the whole project |
| `npm run db:push` | Sync the database schema with Drizzle Kit |

## REST API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register`, `/api/login`, `/api/logout` | Authentication |
| GET | `/api/user` | Current user (`id`, `username`) |
| GET | `/api/transactions?period=` | Your transactions for a period |
| POST | `/api/transactions` | Create a transaction |
| GET / PUT / DELETE | `/api/transactions/:id` | Read, update or delete one of your transactions |
| GET | `/api/summary?period=` | Income, expenses, balance, savings rate and category breakdown for a period |

`period` is one of `thisMonth` (default), `lastMonth`, `last3Months` (this month and the two before), `thisYear` or `all`.

## Project structure

```
client/src/
  pages/        dashboard, transactions, reports, settings, auth
  components/   app components; ui/ holds the shadcn/ui primitives in use
  hooks/        auth, transactions, toasts
  lib/          API client, categories, protected route
server/         Express app, auth, routes, PostgreSQL storage, migrations
shared/         Drizzle schema and Zod validation shared by client and server
```
