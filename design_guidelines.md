# Design Guidelines: Smart Personal Financial Tracker

## Design Approach
**System-Based Approach** inspired by Linear and Notion's clean productivity aesthetics, adapted for financial data clarity. Drawing from successful financial apps like Mint and modern dashboards for data-dense, utility-focused design that prioritizes scanability and trust.

## Core Design Principles
1. **Data Clarity First**: Information hierarchy that makes financial insights immediately scannable
2. **Confident Minimalism**: Clean interfaces that don't sacrifice functionality
3. **Progressive Disclosure**: Complex features revealed contextually without overwhelming
4. **Trust Through Polish**: Precise alignment and professional presentation

## Typography System

**Font Stack**: Inter (primary), SF Mono (numbers/data)

**Hierarchy**:
- Page Headers: text-3xl md:text-4xl, font-semibold
- Section Titles: text-xl md:text-2xl, font-semibold
- Card Headers: text-lg, font-medium
- Body Text: text-base, font-normal
- Data Labels: text-sm, font-medium, uppercase tracking-wide
- Financial Numbers: text-2xl md:text-3xl, font-bold, tabular-nums
- Small Data: text-sm, tabular-nums

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section gaps: gap-6 to gap-8
- Page margins: px-4 md:px-8
- Card spacing: space-y-4

**Grid Structure**:
- Dashboard: 12-column grid with mixed card sizes
- Main container: max-w-7xl mx-auto
- Sidebar navigation: w-64 fixed (desktop), slide-over (mobile)

## Component Library

### Navigation
- **Sidebar Navigation** (Desktop): Fixed left, w-64, with icon + label menu items, active state with subtle background
- **Mobile Navigation**: Bottom tab bar with 4-5 primary actions, or hamburger menu
- **Top Bar**: Account overview, notification bell, user avatar dropdown

### Dashboard Cards
- **Stats Cards**: Grid of 3-4 cards showing key metrics (Total Balance, Monthly Income, Expenses, Savings Rate)
  - Large number display with trend indicator (↑↓ with percentage)
  - Compact layout: p-6, rounded-xl, shadow-sm
- **Chart Cards**: Larger cards (col-span-2) for spending breakdowns, income vs expense trends
  - Card header with title and time period selector (This Month, Last 3 Months, Year)
  - Chart container with appropriate padding
- **Recent Transactions List**: Scrollable card showing last 5-10 transactions
  - Each row: category icon, description, date, amount (right-aligned)
  - Dividers between items

### Transaction Management
- **Transaction Row**: Horizontal layout with icon (left), details (flex-grow), amount (right, bold)
- **Category Pills**: Small rounded badges with icon for quick category identification
- **Add Transaction Button**: Prominent FAB (floating action button) or top-right positioned
- **Transaction Form**: Modal/slide-over with fields for amount, category, date, description, type (income/expense)

### Goal Tracking
- **Goal Cards**: Grid layout (2-3 columns on desktop)
  - Goal name and target amount (header)
  - Progress bar showing current vs target
  - Deadline date and time remaining
  - Action buttons: Edit, Add Funds
- **Progress Indicators**: Linear progress bars with percentage overlay, height h-3 rounded-full
- **Goal Creation Form**: Multi-step if complex, or simple modal with name, target, deadline, monthly contribution suggestion

### Budget Planner
- **Category Budget Bars**: List of spending categories
  - Category name + allocated amount (left)
  - Progress bar showing spent/remaining
  - Actual spent amount (right)
  - Color coding: green (under budget), yellow (near limit), red (over budget)
- **Monthly Summary**: Total budgeted vs actual spent with visual breakdown

### AI Recommendations Panel
- **Insight Cards**: Bordered cards with lightbulb icon
- **Savings Suggestions**: Bulleted list with specific actionable recommendations
- **Goal Achievement Plan**: Timeline or step-by-step breakdown showing monthly targets

### Forms & Inputs
- **Input Fields**: Standard height (h-12), rounded-lg, border focus states
- **Dropdowns**: Category selectors with icons
- **Date Pickers**: Calendar overlay for transaction dates and goal deadlines
- **Currency Inputs**: Right-aligned numbers with currency symbol prefix

### Data Visualization
- **Chart Types**: Line charts (trends), Donut charts (category breakdowns), Bar charts (monthly comparisons)
- **Chart Library**: Use Chart.js or Recharts via CDN
- **Legend Placement**: Below or beside charts, not overlapping data

### Overlays
- **Modals**: Centered, max-w-lg to max-w-2xl depending on content, backdrop blur
- **Slide-overs**: From right for forms/details, w-96 to w-full on mobile
- **Tooltips**: Hover explanations for metrics and terms

## Images
No hero images needed. This is a dashboard-first application. Focus on data visualization and charts instead.

**Icons**: Use Heroicons (outline style for navigation, solid for actions) via CDN

## Layout Patterns

### Dashboard Layout (Main View)
- Sidebar (fixed desktop) with logo, main navigation, account summary at bottom
- Main content area: Stats cards row (4 columns), then 2-column layout with chart card + goals summary
- Below: Recent transactions + quick add transaction

### Responsive Behavior
- Desktop (lg+): Sidebar + multi-column dashboard
- Tablet (md): Collapsible sidebar, 2-column where possible
- Mobile: Bottom navigation, single column, simplified stat cards

## Interaction Patterns
- Inline editing for transaction details
- Drag-to-reorder for goal priorities
- Click chart segments to filter transactions by category
- Swipe gestures on mobile for transaction actions (edit/delete)

**Animations**: Minimal and purposeful - smooth transitions for modal/drawer entrance (duration-200), subtle hover states on cards (hover:shadow-md transition), number count-up animations when stats load