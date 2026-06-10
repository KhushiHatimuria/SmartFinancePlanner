Here’s a clean, professional **README.md** you can paste directly into your project:

---

# 💰 Smart Finance Planner

A full-stack web application that helps users **track expenses, manage budgets, and gain financial insights** in a simple and intuitive way.

---

## 🚀 Features

* 📊 Track income and expenses
* 🧾 Categorize transactions
* 📈 Visualize spending patterns
* 💡 Smart financial insights (AI-ready)
* 🔐 Secure backend with database integration

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* TypeScript
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL (via Drizzle ORM)

---

## 📂 Project Structure

```
SmartFinancePlanner/
│
├── client/        # Frontend (React)
├── server/        # Backend (Node/Express)
├── shared/        # Shared schemas/types
├── drizzle.config.ts
├── package.json
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/SmartFinancePlanner.git
cd SmartFinancePlanner
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Setup environment variables

Create a `.env` file in root:

```
DATABASE_URL=your_database_connection_string
```

---

### 4. Push database schema

```bash
npx drizzle-kit push
```

---

### 5. Run the app

```bash
npm run dev
```

---

## 🌐 Running Locally

App will be available at:

```
http://localhost:5173
```

---

## 📌 Future Enhancements

* 🤖 AI-based spending insights
* 📱 Mobile app integration
* 🔔 Budget alerts & notifications
* ☁️ Cloud deployment
---
# FinTrack - Smart Personal Financial Tracker

## Overview

FinTrack is a web-based personal financial management application that helps users track transactions, set financial goals, manage budgets, and receive AI-powered financial planning insights. The application features a clean, modern interface inspired by Linear and Notion's design systems, with a focus on data clarity and professional presentation.

**Core Features:**
- Transaction tracking with categorization
- Goal setting and progress monitoring
- Budget management with spending alerts
- AI-powered savings plan generation
- Real-time financial analytics and visualizations

**Technology Stack:**
- Frontend: React with TypeScript, Vite build system
- Backend: Express.js (Node.js)
- Styling: Tailwind CSS with shadcn/ui components
- Database: PostgreSQL via Drizzle ORM
- State Management: TanStack Query (React Query)
- Forms: React Hook Form with Zod validation

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Component System:**
- Built on shadcn/ui component library (Radix UI primitives)
- Custom design system using "New York" style variant
- Responsive layout with mobile-first approach
- Theme support (light/dark mode) via ThemeProvider context

**Routing & Navigation:**
- Client-side routing using Wouter (lightweight alternative to React Router)
- Sidebar navigation pattern for desktop, with collapsible mobile menu
- Five main pages: Dashboard, Transactions, Goals, Budget, AI Planner

**State Management:**
- TanStack Query for server state synchronization
- Query invalidation pattern for optimistic updates
- Local form state managed via React Hook Form
- Theme state persisted to localStorage

**Design Principles:**
- Typography: Inter font for UI, JetBrains Mono for numerical data
- Color system: HSL-based with CSS custom properties for theming
- Spacing: Tailwind's 4px-based scale (2, 4, 6, 8, 12, 16)
- Elevation: Shadow system with hover/active states for interactive elements

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- HTTP-only API (no WebSocket currently, though server infrastructure supports it)
- JSON request/response format
- Middleware: body parsing, CORS handling, request logging

**Storage Layer:**
- Abstract storage interface (IStorage) for data operations
- In-memory storage implementation (MemStorage) for development
- Designed for easy swap to database-backed storage (Drizzle ORM ready)
- Database schema defined in shared/schema.ts using Drizzle and Zod

**API Structure:**
RESTful endpoints organized by resource:
- `/api/transactions` - CRUD operations for financial transactions
- `/api/goals` - CRUD operations for financial goals
- `/api/budgets` - CRUD operations for category budgets
- `/api/savings-plan/generate` - AI-powered plan generation

**Data Validation:**
- Shared Zod schemas between client and server
- Runtime validation on API requests
- Type-safe database operations via Drizzle ORM

**Build System:**
- Vite for frontend bundling and HMR
- esbuild for server bundling (production builds)
- Custom build script that bundles select dependencies to reduce cold start times
- Separate development and production modes

### Data Models

**Transaction:**
- Type: income or expense
- Amount, category, description, date
- Categories include: housing, transportation, food, utilities, healthcare, entertainment, shopping, education, savings, other

**Goal:**
- Name, target amount, current amount
- Deadline date, category
- Progress tracking via percentage calculation

**Budget:**
- Category-based spending limits
- Monthly tracking periods
- Spent amount tracking against limit
- Visual progress indicators and alerts

**Savings Plan (AI-generated):**
- Goal-specific recommendations
- Monthly contribution suggestions
- Timeline projections
- Contextual financial insights

### Development Workflow

**Hot Module Replacement:**
- Vite HMR in development mode
- Template reloading with cache-busting for index.html
- Middleware mode integration with Express

**Type Safety:**
- Shared types between client and server via @shared directory
- Path aliases configured in tsconfig.json (@/, @shared/, @assets/)
- Strict TypeScript configuration

**Error Handling:**
- Runtime error overlay in development (Replit plugin)
- Toast notifications for user-facing errors
- Structured error responses from API

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless** - PostgreSQL database client optimized for serverless/edge environments
- **drizzle-orm** - TypeScript ORM for database operations
- **drizzle-kit** - Database migration and schema management tools
- **express** - Web server framework
- **react** & **react-dom** - UI library (via @vitejs/plugin-react)
- **vite** - Build tool and development server
- **wouter** - Lightweight routing library

### UI & Styling
- **@radix-ui/** - Unstyled, accessible component primitives (30+ component packages)
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant styling
- **lucide-react** - Icon library
- **recharts** - Charting library for financial visualizations

### Forms & Validation
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolvers for react-hook-form
- **zod** - Schema validation library
- **drizzle-zod** - Zod integration for Drizzle schemas

### Data Fetching & State
- **@tanstack/react-query** - Server state management and caching
- **date-fns** - Date manipulation utilities

### AI Integration
- **openai** - OpenAI API client for AI-powered financial planning (imported but implementation in progress)

### Development Tools
- **typescript** - Type system
- **tsx** - TypeScript execution for Node.js
- **@replit/vite-plugin-*** - Replit-specific development enhancements
- **postcss** & **autoprefixer** - CSS processing

### Session & Storage (for future use)
- **connect-pg-simple** - PostgreSQL session store
- **express-session** - Session middleware

### Database Configuration
- PostgreSQL via DATABASE_URL environment variable
- Drizzle schema location: `./shared/schema.ts`
- Migrations directory: `./migrations`
- Database dialect: postgresql

---

## 🤝 Contributing

Feel free to fork the repo and submit pull requests.

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

Developed by **Khushi Hatimuria**




