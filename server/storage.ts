import {
  type Transaction,
  type InsertTransaction,
  type Goal,
  type InsertGoal,
  type Budget,
  type InsertBudget,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getTransactions(): Promise<Transaction[]>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  deleteTransaction(id: string): Promise<boolean>;

  getGoals(): Promise<Goal[]>;
  getGoal(id: string): Promise<Goal | undefined>;
  createGoal(goal: InsertGoal): Promise<Goal>;
  updateGoal(id: string, data: Partial<Goal>): Promise<Goal | undefined>;
  deleteGoal(id: string): Promise<boolean>;

  getBudgets(): Promise<Budget[]>;
  getBudget(id: string): Promise<Budget | undefined>;
  createBudget(budget: InsertBudget): Promise<Budget>;
  updateBudget(id: string, data: Partial<Budget>): Promise<Budget | undefined>;
  deleteBudget(id: string): Promise<boolean>;
  updateBudgetSpent(category: string, month: string, amount: number): Promise<void>;
}

export class MemStorage implements IStorage {
  private transactions: Map<string, Transaction>;
  private goals: Map<string, Goal>;
  private budgets: Map<string, Budget>;

  constructor() {
    this.transactions = new Map();
    this.goals = new Map();
    this.budgets = new Map();
  }

  async getTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values());
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = { ...insertTransaction, id };
    this.transactions.set(id, transaction);

    if (transaction.type === "expense") {
      const month = transaction.date.slice(0, 7);
      await this.updateBudgetSpent(transaction.category, month, transaction.amount);
    }

    return transaction;
  }

  async deleteTransaction(id: string): Promise<boolean> {
    const transaction = this.transactions.get(id);
    if (transaction && transaction.type === "expense") {
      const month = transaction.date.slice(0, 7);
      await this.updateBudgetSpent(transaction.category, month, -transaction.amount);
    }
    return this.transactions.delete(id);
  }

  async getGoals(): Promise<Goal[]> {
    return Array.from(this.goals.values());
  }

  async getGoal(id: string): Promise<Goal | undefined> {
    return this.goals.get(id);
  }

  async createGoal(insertGoal: InsertGoal): Promise<Goal> {
    const id = randomUUID();
    const goal: Goal = { ...insertGoal, id };
    this.goals.set(id, goal);
    return goal;
  }

  async updateGoal(id: string, data: Partial<Goal>): Promise<Goal | undefined> {
    const goal = this.goals.get(id);
    if (!goal) return undefined;
    const updatedGoal = { ...goal, ...data };
    this.goals.set(id, updatedGoal);
    return updatedGoal;
  }

  async deleteGoal(id: string): Promise<boolean> {
    return this.goals.delete(id);
  }

  async getBudgets(): Promise<Budget[]> {
    return Array.from(this.budgets.values());
  }

  async getBudget(id: string): Promise<Budget | undefined> {
    return this.budgets.get(id);
  }

  async createBudget(insertBudget: InsertBudget): Promise<Budget> {
    const id = randomUUID();

    const transactions = await this.getTransactions();
    const spent = transactions
      .filter(
        (t) =>
          t.type === "expense" &&
          t.category === insertBudget.category &&
          t.date.startsWith(insertBudget.month)
      )
      .reduce((sum, t) => sum + t.amount, 0);

    const budget: Budget = { ...insertBudget, id, spent };
    this.budgets.set(id, budget);
    return budget;
  }

  async updateBudget(id: string, data: Partial<Budget>): Promise<Budget | undefined> {
    const budget = this.budgets.get(id);
    if (!budget) return undefined;
    const updatedBudget = { ...budget, ...data };
    this.budgets.set(id, updatedBudget);
    return updatedBudget;
  }

  async deleteBudget(id: string): Promise<boolean> {
    return this.budgets.delete(id);
  }

  async updateBudgetSpent(
    category: string,
    month: string,
    amount: number
  ): Promise<void> {
    const budgets = await this.getBudgets();
    const budget = budgets.find(
      (b) => b.category === category && b.month === month
    );
    if (budget) {
      await this.updateBudget(budget.id, {
        spent: Math.max(0, budget.spent + amount),
      });
    }
  }
}

export const storage = new MemStorage();
