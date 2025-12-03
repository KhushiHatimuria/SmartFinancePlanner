import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertTransactionSchema,
  insertGoalSchema,
  insertBudgetSchema,
} from "@shared/schema";
import OpenAI from "openai";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/transactions", async (_req, res) => {
    const transactions = await storage.getTransactions();
    res.json(transactions);
  });

  app.post("/api/transactions", async (req, res) => {
    const result = insertTransactionSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.message });
    }
    const transaction = await storage.createTransaction(result.data);
    res.status(201).json(transaction);
  });

  app.delete("/api/transactions/:id", async (req, res) => {
    const deleted = await storage.deleteTransaction(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Transaction not found" });
    }
    res.status(204).send();
  });

  app.get("/api/goals", async (_req, res) => {
    const goals = await storage.getGoals();
    res.json(goals);
  });

  app.post("/api/goals", async (req, res) => {
    const result = insertGoalSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.message });
    }
    const goal = await storage.createGoal(result.data);
    res.status(201).json(goal);
  });

  app.patch("/api/goals/:id", async (req, res) => {
    const goal = await storage.updateGoal(req.params.id, req.body);
    if (!goal) {
      return res.status(404).json({ error: "Goal not found" });
    }
    res.json(goal);
  });

  app.delete("/api/goals/:id", async (req, res) => {
    const deleted = await storage.deleteGoal(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Goal not found" });
    }
    res.status(204).send();
  });

  app.get("/api/budgets", async (_req, res) => {
    const budgets = await storage.getBudgets();
    res.json(budgets);
  });

  app.post("/api/budgets", async (req, res) => {
    const result = insertBudgetSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.message });
    }
    const budget = await storage.createBudget(result.data);
    res.status(201).json(budget);
  });

  app.patch("/api/budgets/:id", async (req, res) => {
    const budget = await storage.updateBudget(req.params.id, req.body);
    if (!budget) {
      return res.status(404).json({ error: "Budget not found" });
    }
    res.json(budget);
  });

  app.delete("/api/budgets/:id", async (req, res) => {
    const deleted = await storage.deleteBudget(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Budget not found" });
    }
    res.status(204).send();
  });

  app.post("/api/savings-plan/generate", async (req, res) => {
    const { goalId } = req.body;

    if (!goalId) {
      return res.status(400).json({ error: "Goal ID is required" });
    }

    const goal = await storage.getGoal(goalId);
    if (!goal) {
      return res.status(404).json({ error: "Goal not found" });
    }

    const transactions = await storage.getTransactions();
    const budgets = await storage.getBudgets();

    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const expensesByCategory: Record<string, number> = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        expensesByCategory[t.category] =
          (expensesByCategory[t.category] || 0) + t.amount;
      });

    const dates = transactions.map((t) => new Date(t.date));
    const minDate =
      dates.length > 0
        ? new Date(Math.min(...dates.map((d) => d.getTime())))
        : new Date();
    const maxDate =
      dates.length > 0
        ? new Date(Math.max(...dates.map((d) => d.getTime())))
        : new Date();
    const months =
      Math.max(
        1,
        (maxDate.getFullYear() - minDate.getFullYear()) * 12 +
          (maxDate.getMonth() - minDate.getMonth()) +
          1
      );

    const avgMonthlyIncome = totalIncome / months;
    const avgMonthlyExpenses = totalExpenses / months;
    const remainingAmount = goal.targetAmount - goal.currentAmount;
    const deadlineDate = new Date(goal.deadline);
    const today = new Date();
    const monthsUntilDeadline = Math.max(
      1,
      (deadlineDate.getFullYear() - today.getFullYear()) * 12 +
        (deadlineDate.getMonth() - today.getMonth())
    );
    const requiredMonthlySaving = remainingAmount / monthsUntilDeadline;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      const fallbackPlan = {
        id: `plan-${Date.now()}`,
        goalId,
        monthlyTarget: Math.round(requiredMonthlySaving * 100) / 100,
        projectedCompletion: goal.deadline,
        recommendations: [
          `Save ${formatCurrency(requiredMonthlySaving)} each month to reach your goal on time`,
          "Track all expenses to identify areas where you can cut back",
          "Set up automatic transfers to a dedicated savings account",
          "Review subscriptions and cancel any you don't actively use",
          "Consider the 50/30/20 budgeting rule: needs, wants, savings",
        ],
        insights: `Based on your financial data, you need to save approximately ${formatCurrency(requiredMonthlySaving)} per month to reach your ${goal.name} goal of ${formatCurrency(goal.targetAmount)} by ${new Date(goal.deadline).toLocaleDateString()}. Your current average monthly income is ${formatCurrency(avgMonthlyIncome)} and expenses are ${formatCurrency(avgMonthlyExpenses)}, leaving potential savings of ${formatCurrency(avgMonthlyIncome - avgMonthlyExpenses)} per month.`,
      };
      return res.json(fallbackPlan);
    }

    try {
      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const openai = new OpenAI({ apiKey });

      const prompt = `You are a personal financial advisor. Analyze the following financial data and create a personalized savings plan.

Goal: ${goal.name}
Target Amount: $${goal.targetAmount}
Current Savings: $${goal.currentAmount}
Remaining: $${remainingAmount}
Deadline: ${goal.deadline}
Months Until Deadline: ${monthsUntilDeadline}

Financial Summary:
- Average Monthly Income: $${avgMonthlyIncome.toFixed(2)}
- Average Monthly Expenses: $${avgMonthlyExpenses.toFixed(2)}
- Potential Monthly Savings: $${(avgMonthlyIncome - avgMonthlyExpenses).toFixed(2)}
- Required Monthly Saving: $${requiredMonthlySaving.toFixed(2)}

Expense Breakdown:
${Object.entries(expensesByCategory)
  .map(([cat, amount]) => `- ${cat}: $${amount.toFixed(2)}`)
  .join("\n")}

Current Budgets:
${budgets.map((b) => `- ${b.category}: $${b.spent} of $${b.limit} limit`).join("\n") || "No budgets set"}

Provide a response in JSON format with the following structure:
{
  "monthlyTarget": <recommended monthly saving amount as a number>,
  "projectedCompletion": "<ISO date string when goal will be achieved>",
  "recommendations": ["<specific actionable tip 1>", "<tip 2>", "<tip 3>", "<tip 4>", "<tip 5>"],
  "insights": "<2-3 sentence analysis of their financial situation and path to goal>"
}

Be specific about which categories to cut spending in based on the expense breakdown. Make recommendations actionable and personalized.`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("No response from OpenAI");
      }

      const planData = JSON.parse(content);

      const savingsPlan = {
        id: `plan-${Date.now()}`,
        goalId,
        monthlyTarget: planData.monthlyTarget,
        projectedCompletion: planData.projectedCompletion,
        recommendations: planData.recommendations,
        insights: planData.insights,
      };

      res.json(savingsPlan);
    } catch (error) {
      console.error("OpenAI API error:", error);
      const fallbackPlan = {
        id: `plan-${Date.now()}`,
        goalId,
        monthlyTarget: Math.round(requiredMonthlySaving * 100) / 100,
        projectedCompletion: goal.deadline,
        recommendations: [
          `Save ${formatCurrency(requiredMonthlySaving)} each month to reach your goal on time`,
          "Track all expenses to identify areas where you can cut back",
          "Set up automatic transfers to a dedicated savings account",
          "Review subscriptions and cancel any you don't actively use",
          "Consider the 50/30/20 budgeting rule: needs, wants, savings",
        ],
        insights: `Based on your financial data, you need to save approximately ${formatCurrency(requiredMonthlySaving)} per month to reach your ${goal.name} goal of ${formatCurrency(goal.targetAmount)} by ${new Date(goal.deadline).toLocaleDateString()}. Your current average monthly income is ${formatCurrency(avgMonthlyIncome)} and expenses are ${formatCurrency(avgMonthlyExpenses)}, leaving potential savings of ${formatCurrency(avgMonthlyIncome - avgMonthlyExpenses)} per month.`,
      };
      res.json(fallbackPlan);
    }
  });

  return httpServer;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
