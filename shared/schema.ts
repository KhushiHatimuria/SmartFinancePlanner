import { z } from "zod";

export const TRANSACTION_CATEGORIES = [
  "housing",
  "transportation",
  "food",
  "utilities",
  "healthcare",
  "entertainment",
  "shopping",
  "education",
  "savings",
  "income",
  "other"
] as const;

export type TransactionCategory = typeof TRANSACTION_CATEGORIES[number];

export const transactionSchema = z.object({
  id: z.string(),
  type: z.enum(["income", "expense"]),
  amount: z.number().positive(),
  category: z.enum(TRANSACTION_CATEGORIES),
  description: z.string().min(1),
  date: z.string(),
});

export const insertTransactionSchema = transactionSchema.omit({ id: true });

export type Transaction = z.infer<typeof transactionSchema>;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

export const goalSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  targetAmount: z.number().positive(),
  currentAmount: z.number().min(0),
  deadline: z.string(),
  category: z.string(),
});

export const insertGoalSchema = goalSchema.omit({ id: true });

export type Goal = z.infer<typeof goalSchema>;
export type InsertGoal = z.infer<typeof insertGoalSchema>;

export const budgetSchema = z.object({
  id: z.string(),
  category: z.enum(TRANSACTION_CATEGORIES),
  limit: z.number().positive(),
  spent: z.number().min(0),
  month: z.string(),
});

export const insertBudgetSchema = budgetSchema.omit({ id: true, spent: true });

export type Budget = z.infer<typeof budgetSchema>;
export type InsertBudget = z.infer<typeof insertBudgetSchema>;

export const savingsPlanSchema = z.object({
  id: z.string(),
  goalId: z.string(),
  recommendations: z.array(z.string()),
  monthlyTarget: z.number(),
  projectedCompletion: z.string(),
  insights: z.string(),
});

export type SavingsPlan = z.infer<typeof savingsPlanSchema>;

export const users = {
  id: "",
  username: "",
  password: "",
};

export const insertUserSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users;
