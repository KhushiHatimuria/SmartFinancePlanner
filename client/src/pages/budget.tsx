import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  Plus,
  Wallet,
  AlertTriangle,
  CheckCircle,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  formatCurrency,
  getCurrentMonth,
  getMonthName,
  getCategoryLabel,
} from "@/lib/utils";
import {
  type Budget,
  type InsertBudget,
  insertBudgetSchema,
  TRANSACTION_CATEGORIES,
} from "@shared/schema";
import { z } from "zod";

const budgetFormSchema = insertBudgetSchema.extend({
  limit: z.coerce.number().positive("Budget limit must be positive"),
});

function BudgetForm({
  month,
  existingCategories,
  onSuccess,
  onCancel,
}: {
  month: string;
  existingCategories: string[];
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const { toast } = useToast();
  const availableCategories = TRANSACTION_CATEGORIES.filter(
    (c) => c !== "income" && !existingCategories.includes(c)
  );

  const form = useForm<InsertBudget>({
    resolver: zodResolver(budgetFormSchema),
    defaultValues: {
      category: availableCategories[0] || "other",
      limit: 0,
      month,
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: InsertBudget) => apiRequest("POST", "/api/budgets", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/budgets"] });
      toast({
        title: "Budget created",
        description: "Your budget category has been set.",
      });
      onSuccess();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create budget. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBudget) => {
    createMutation.mutate({ ...data, month });
  };

  if (availableCategories.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted-foreground">
          All expense categories have budgets set for this month.
        </p>
        <Button variant="outline" className="mt-4" onClick={onCancel}>
          Close
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-budget-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {availableCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {getCategoryLabel(category)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="limit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Monthly Limit</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  {...field}
                  data-testid="input-budget-limit"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2 justify-end pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={createMutation.isPending}
            data-testid="button-submit-budget"
          >
            {createMutation.isPending ? "Creating..." : "Set Budget"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

function BudgetCard({
  budget,
  onDelete,
}: {
  budget: Budget;
  onDelete: (id: string) => void;
}) {
  const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
  const remaining = budget.limit - budget.spent;
  const isOverBudget = budget.spent > budget.limit;
  const isNearLimit = percentage >= 80 && !isOverBudget;

  return (
    <Card className="hover-elevate" data-testid={`budget-card-${budget.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`rounded-lg p-2.5 ${
                isOverBudget
                  ? "bg-destructive/10"
                  : isNearLimit
                    ? "bg-chart-4/10"
                    : "bg-primary/10"
              }`}
            >
              {isOverBudget ? (
                <AlertTriangle className="h-5 w-5 text-destructive" />
              ) : isNearLimit ? (
                <AlertTriangle className="h-5 w-5 text-chart-4" />
              ) : (
                <CheckCircle className="h-5 w-5 text-primary" />
              )}
            </div>
            <div>
              <h3 className="font-semibold">{getCategoryLabel(budget.category)}</h3>
              <p className="text-xs text-muted-foreground">
                {isOverBudget
                  ? "Over budget!"
                  : isNearLimit
                    ? "Near limit"
                    : "On track"}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(budget.id)}
            data-testid={`button-delete-budget-${budget.id}`}
          >
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}
            </span>
            <span className="font-medium">{percentage.toFixed(0)}%</span>
          </div>
          <Progress
            value={percentage}
            className={`h-2 ${
              isOverBudget
                ? "[&>div]:bg-destructive"
                : isNearLimit
                  ? "[&>div]:bg-chart-4"
                  : ""
            }`}
          />
          <p
            className={`text-sm font-medium ${
              isOverBudget ? "text-destructive" : "text-muted-foreground"
            }`}
          >
            {isOverBudget
              ? `${formatCurrency(Math.abs(remaining))} over budget`
              : `${formatCurrency(remaining)} remaining`}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function BudgetPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const { toast } = useToast();

  const { data: budgets = [], isLoading } = useQuery<Budget[]>({
    queryKey: ["/api/budgets", selectedMonth],
  });

  const monthBudgets = budgets.filter((b) => b.month === selectedMonth);

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/budgets/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/budgets"] });
      toast({
        title: "Budget deleted",
        description: "The budget has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete budget.",
        variant: "destructive",
      });
    },
  });

  const totalBudget = monthBudgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = monthBudgets.reduce((sum, b) => sum + b.spent, 0);
  const overallPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const navigateMonth = (direction: "prev" | "next") => {
    const [year, month] = selectedMonth.split("-").map(Number);
    const newDate = new Date(year, month - 1 + (direction === "next" ? 1 : -1), 1);
    setSelectedMonth(
      `${newDate.getFullYear()}-${String(newDate.getMonth() + 1).padStart(2, "0")}`
    );
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-budget-title">
            Budget Planner
          </h1>
          <p className="text-muted-foreground">
            Set spending limits by category
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-budget">
              <Plus className="mr-2 h-4 w-4" />
              Add Budget
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Set Category Budget</DialogTitle>
            </DialogHeader>
            <BudgetForm
              month={selectedMonth}
              existingCategories={monthBudgets.map((b) => b.category)}
              onSuccess={() => setIsDialogOpen(false)}
              onCancel={() => setIsDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigateMonth("prev")}
          data-testid="button-prev-month"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-xl font-semibold" data-testid="text-current-month">
          {getMonthName(selectedMonth)}
        </h2>
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigateMonth("next")}
          data-testid="button-next-month"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <Card className="bg-muted/50">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-3">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Overview</p>
                <p className="text-2xl font-bold tabular-nums">
                  {formatCurrency(totalSpent)}{" "}
                  <span className="text-base font-normal text-muted-foreground">
                    of {formatCurrency(totalBudget)}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex-1 max-w-xs">
              <div className="flex items-center justify-between mb-1 text-sm">
                <span className="text-muted-foreground">Total Spent</span>
                <span className="font-medium">{overallPercentage.toFixed(0)}%</span>
              </div>
              <Progress
                value={Math.min(overallPercentage, 100)}
                className={`h-3 ${
                  overallPercentage > 100 ? "[&>div]:bg-destructive" : ""
                }`}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Skeleton className="h-10 w-10 rounded-lg" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="h-2 w-full mb-2" />
                <Skeleton className="h-4 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : monthBudgets.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Wallet className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium">No budgets set</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              Create budgets for different spending categories to track and
              control your expenses for {getMonthName(selectedMonth)}.
            </p>
            <Button
              className="mt-4"
              onClick={() => setIsDialogOpen(true)}
              data-testid="button-create-first-budget"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Budget
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {monthBudgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              onDelete={(id) => deleteMutation.mutate(id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
