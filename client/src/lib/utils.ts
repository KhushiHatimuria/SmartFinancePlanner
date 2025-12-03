import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function getCurrentMonth(): string {
  return new Date().toISOString().slice(0, 7);
}

export function getMonthName(monthString: string): string {
  const [year, month] = monthString.split("-");
  return new Date(parseInt(year), parseInt(month) - 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function getDaysRemaining(deadline: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadlineDate = new Date(deadline);
  deadlineDate.setHours(0, 0, 0, 0);
  const diffTime = deadlineDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    housing: "hsl(var(--chart-1))",
    transportation: "hsl(var(--chart-2))",
    food: "hsl(var(--chart-3))",
    utilities: "hsl(var(--chart-4))",
    healthcare: "hsl(var(--chart-5))",
    entertainment: "hsl(var(--chart-1))",
    shopping: "hsl(var(--chart-2))",
    education: "hsl(var(--chart-3))",
    savings: "hsl(var(--chart-4))",
    income: "hsl(var(--primary))",
    other: "hsl(var(--muted-foreground))",
  };
  return colors[category] || "hsl(var(--muted-foreground))";
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    housing: "Housing",
    transportation: "Transportation",
    food: "Food & Dining",
    utilities: "Utilities",
    healthcare: "Healthcare",
    entertainment: "Entertainment",
    shopping: "Shopping",
    education: "Education",
    savings: "Savings",
    income: "Income",
    other: "Other",
  };
  return labels[category] || category;
}
