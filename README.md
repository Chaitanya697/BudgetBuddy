# BudgetBuddy — Personal Finance Tracker

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

A full-stack budgeting app: sign up, log income and expenses by category, and see your balance,
savings rate and spending breakdown on a dashboard with charts.

## Features

- **Authentication** — register / login / logout with Passport (local strategy), scrypt-hashed passwords, sessions stored in PostgreSQL
- **Transactions** — create, edit, delete and list income/expense entries with category, date and note (validated with Zod)
- **Dashboard** — summary cards (income, expenses, balance, savings rate) and an expense-by-category chart (Recharts)
- **Reports & settings** pages, protected routes on the client
- **Categories** — Salary, Freelance, Investments; Housing, Food & Dining, Transportation, Utilities, Healthcare, Education and more

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix), TanStack Query, Wouter, Recharts |
| Backend | Node.js, Express, Passport, express-session + connect-pg-simple |
| Database | PostgreSQL via Drizzle ORM (`shared/schema.ts`) |

## REST API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register` · `/api/login` · `/api/logout` | Auth |
| GET | `/api/user` | Current user |
| GET / POST | `/api/transactions` | List / create transactions |
| GET / PUT / DELETE | `/api/transactions/:id` | Read / update / delete one |
| GET | `/api/summary` | Income, expenses, balance, savings rate, category breakdown |

## Run locally

```bash
npm install
cp .env.example .env      # set DATABASE_URL and SESSION_SECRET
npm run db:push           # create tables with drizzle-kit
npm run dev               # http://localhost:5000
```

Production: `npm run build && npm start`.

## Project structure

```
client/src/   pages (dashboard, transactions, reports, settings, auth), components, hooks
server/       Express app, auth, routes, storage (PostgreSQL), migrations
shared/       Drizzle schema + Zod validation shared by client and server
```
