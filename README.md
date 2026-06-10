<div align="center">

<br/>

# 💰 Smart Finance Planner

**Your personal AI-powered financial companion**

*Track. Plan. Grow.*

<br/>

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)

<br/>

![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-orange?style=flat-square)

</div>

---

## ✨ What is Smart Finance Planner?

> A sleek, modern personal finance app that puts you in control — track every rupee, set goals that actually stick, and let AI tell you how to get there faster.

Built with a design philosophy inspired by **Linear** and **Notion** — minimal, fast, and genuinely beautiful.

---

## 🎯 Core Features

| Feature | Description |
|---|---|
| 📊 **Dashboard** | Real-time financial snapshot at a glance |
| 💸 **Transaction Tracker** | Log income & expenses with smart categorization |
| 🎯 **Goal Setting** | Set targets with visual progress tracking |
| 📅 **Budget Manager** | Category-wise budgets with spending alerts |
| 🤖 **AI Planner** | GPT-powered savings plans & financial insights |
| 📈 **Analytics** | Beautiful charts to visualize spending patterns |

---

## 🛠️ Tech Stack

```
Frontend          Backend           Database          AI
──────────────    ──────────────    ──────────────    ──────────────
React + Vite      Express.js        PostgreSQL        OpenAI API
TypeScript        Node.js           Drizzle ORM       GPT-powered
Tailwind CSS      REST API          Drizzle-Zod       Savings Plans
shadcn/ui         TanStack Query    Neon Serverless
Recharts          React Hook Form
Wouter Router     Zod Validation
```

---

## 📁 Project Structure

```
SmartFinancePlanner/
│
├── 📂 client/                  # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Dashboard, Transactions, Goals...
│   │   └── lib/                # Utilities & API hooks
│
├── 📂 server/                  # Express Backend
│   ├── routes/                 # API route handlers
│   ├── storage/                # Data layer abstraction
│   └── index.ts
│
├── 📂 shared/                  # Shared Types & Schemas
│   └── schema.ts               # Drizzle + Zod schemas
│
├── drizzle.config.ts
└── package.json
```

---

## ⚡ Quick Start

### Prerequisites

Make sure you have these installed:
- Node.js `v18+`
- PostgreSQL database (or [Neon](https://neon.tech) for serverless)

---

### 1️⃣ Clone the repo

```bash
git clone https://github.com/your-username/SmartFinancePlanner.git
cd SmartFinancePlanner
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Set up environment variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=your_postgresql_connection_string

# (Optional) OpenAI for AI features
OPENAI_API_KEY=your_openai_api_key
```

### 4️⃣ Push database schema

```bash
npx drizzle-kit push
```

### 5️⃣ Start the app 🚀

```bash
npm run dev
```

> App running at → **http://localhost:5173**

---

## 📸 Pages Overview

```
🏠  Dashboard     →  Financial overview, recent activity, KPIs
💳  Transactions  →  Add/view/filter all income & expenses
🎯  Goals         →  Track savings goals with progress bars
📊  Budget        →  Set & monitor category-wise budgets
🤖  AI Planner    →  Generate personalized savings strategies
```

---

## 🗂️ Data Models

<details>
<summary><b>Transaction</b></summary>

```ts
{
  id: number
  type: "income" | "expense"
  amount: number
  category: "housing" | "food" | "transport" | "entertainment" | ...
  description: string
  date: Date
}
```
</details>

<details>
<summary><b>Goal</b></summary>

```ts
{
  id: number
  name: string
  targetAmount: number
  currentAmount: number
  deadline: Date
  category: string
}
```
</details>

<details>
<summary><b>Budget</b></summary>

```ts
{
  id: number
  category: string
  limit: number
  spent: number
  period: "monthly"
}
```
</details>

---

## 🔮 Roadmap

- [x] Transaction tracking & categorization
- [x] Goals & budget management
- [x] AI-powered savings plans
- [x] Financial analytics & charts
- [ ] 📱 Mobile app (React Native)
- [ ] 🔔 Budget alerts & push notifications
- [ ] ☁️ Cloud deployment (Vercel + Railway)
- [ ] 🔐 User authentication & multi-account
- [ ] 📤 Export reports as PDF/CSV

---

## 🤝 Contributing

Contributions are welcome! Here's how:

```bash
# 1. Fork the project
# 2. Create your feature branch
git checkout -b feature/amazing-feature

# 3. Commit your changes
git commit -m "feat: add amazing feature"

# 4. Push to the branch
git push origin feature/amazing-feature

# 5. Open a Pull Request 🎉
```

---

## 📄 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute.

---

<div align="center">

### 👩‍💻 Built with ❤️ by

**Khushi Hatimuria** &nbsp;&amp;&nbsp; **Nisha Sinha**

<br/>

*If this project helped you, consider giving it a* ⭐

</div>
