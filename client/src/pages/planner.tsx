import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  Sparkles,
  Target,
  Lightbulb,
  Calendar,
  TrendingUp,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Goal, Transaction, SavingsPlan } from "@shared/schema";

export default function Planner() {
  const [selectedGoalId, setSelectedGoalId] = useState<string>("");
  const [generatedPlan, setGeneratedPlan] = useState<SavingsPlan | null>(null);
  const { toast } = useToast();

  const { data: goals = [], isLoading: loadingGoals } = useQuery<Goal[]>({
    queryKey: ["/api/goals"],
  });

  const { data: transactions = [], isLoading: loadingTransactions } = useQuery<
    Transaction[]
  >({
    queryKey: ["/api/transactions"],
  });

  const generatePlanMutation = useMutation({
    mutationFn: async (goalId: string) => {
      const response = await apiRequest("POST", "/api/savings-plan/generate", {
        goalId,
      });
      const data = await response.json();
      return data as SavingsPlan;
    },
    onSuccess: (plan) => {
      setGeneratedPlan(plan);
      toast({
        title: "Plan generated",
        description: "Your personalized savings plan is ready!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description:
          "Failed to generate plan. Please ensure your OpenAI API key is configured.",
        variant: "destructive",
      });
    },
  });

  const selectedGoal = goals.find((g) => g.id === selectedGoalId);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const avgMonthlyIncome = totalIncome / Math.max(1, getMonthsOfData(transactions));
  const avgMonthlyExpenses =
    totalExpenses / Math.max(1, getMonthsOfData(transactions));
  const avgMonthlySavings = avgMonthlyIncome - avgMonthlyExpenses;

  function getMonthsOfData(transactions: Transaction[]): number {
    if (transactions.length === 0) return 1;
    const dates = transactions.map((t) => new Date(t.date));
    const minDate = new Date(Math.min(...dates.map((d) => d.getTime())));
    const maxDate = new Date(Math.max(...dates.map((d) => d.getTime())));
    const months =
      (maxDate.getFullYear() - minDate.getFullYear()) * 12 +
      (maxDate.getMonth() - minDate.getMonth()) +
      1;
    return Math.max(1, months);
  }

  const isLoading = loadingGoals || loadingTransactions;

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-planner-title">
          AI Savings Planner
        </h1>
        <p className="text-muted-foreground">
          Get personalized recommendations to achieve your goals faster
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-medium">
              <Sparkles className="h-5 w-5 text-primary" />
              Generate Your Plan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select a Goal</label>
              {isLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : goals.length === 0 ? (
                <div className="rounded-lg border border-dashed p-4 text-center">
                  <Target className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No goals found. Create a goal first to generate a savings plan.
                  </p>
                </div>
              ) : (
                <Select value={selectedGoalId} onValueChange={setSelectedGoalId}>
                  <SelectTrigger data-testid="select-goal-for-plan">
                    <SelectValue placeholder="Choose a goal to plan for" />
                  </SelectTrigger>
                  <SelectContent>
                    {goals
                      .filter((g) => g.currentAmount < g.targetAmount)
                      .map((goal) => (
                        <SelectItem key={goal.id} value={goal.id}>
                          {goal.name} - {formatCurrency(goal.targetAmount)}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            {selectedGoal && (
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/10 p-2.5">
                      <Target className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h3 className="font-semibold">{selectedGoal.name}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span>
                          Target: {formatCurrency(selectedGoal.targetAmount)}
                        </span>
                        <span>
                          Current: {formatCurrency(selectedGoal.currentAmount)}
                        </span>
                        <span>
                          Remaining:{" "}
                          {formatCurrency(
                            selectedGoal.targetAmount - selectedGoal.currentAmount
                          )}
                        </span>
                        <span>Deadline: {formatDate(selectedGoal.deadline)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Button
              className="w-full"
              size="lg"
              disabled={!selectedGoalId || generatePlanMutation.isPending}
              onClick={() => generatePlanMutation.mutate(selectedGoalId)}
              data-testid="button-generate-plan"
            >
              {generatePlanMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Plan...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate AI Savings Plan
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-medium">
              <TrendingUp className="h-5 w-5 text-chart-2" />
              Your Spending Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex justify-between">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                ))}
              </div>
            ) : transactions.length === 0 ? (
              <div className="text-center py-4">
                <AlertCircle className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Add transactions to see your spending analysis
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Avg. Monthly Income
                  </span>
                  <span className="font-semibold text-primary tabular-nums">
                    {formatCurrency(avgMonthlyIncome)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Avg. Monthly Expenses
                  </span>
                  <span className="font-semibold text-destructive tabular-nums">
                    {formatCurrency(avgMonthlyExpenses)}
                  </span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Potential Monthly Savings
                    </span>
                    <span
                      className={`font-bold tabular-nums ${
                        avgMonthlySavings >= 0 ? "text-primary" : "text-destructive"
                      }`}
                    >
                      {formatCurrency(Math.max(0, avgMonthlySavings))}
                    </span>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {generatedPlan && (
        <Card data-testid="card-generated-plan">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-medium">
              <Lightbulb className="h-5 w-5 text-chart-4" />
              Your Personalized Savings Plan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-primary/10 p-2.5">
                      <TrendingUp className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Monthly Target
                      </p>
                      <p className="text-xl font-bold tabular-nums">
                        {formatCurrency(generatedPlan.monthlyTarget)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-chart-2/5 border-chart-2/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-chart-2/10 p-2.5">
                      <Calendar className="h-5 w-5 text-chart-2" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Projected Completion
                      </p>
                      <p className="text-xl font-bold">
                        {formatDate(generatedPlan.projectedCompletion)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-chart-3/5 border-chart-3/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-chart-3/10 p-2.5">
                      <Target className="h-5 w-5 text-chart-3" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Goal</p>
                      <p className="text-xl font-bold truncate">
                        {selectedGoal?.name}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Insights
              </h3>
              <Card className="bg-muted/50">
                <CardContent className="p-4">
                  <p className="text-sm leading-relaxed">{generatedPlan.insights}</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-chart-4" />
                Recommendations
              </h3>
              <div className="space-y-2">
                {(generatedPlan.recommendations || []).map((rec, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-lg border bg-card p-3"
                    data-testid={`recommendation-${index}`}
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {index + 1}
                    </div>
                    <p className="text-sm">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!generatedPlan && !generatePlanMutation.isPending && (
        <Card className="bg-muted/30">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="rounded-full bg-primary/10 p-4 mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-medium">Ready to accelerate your savings?</h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-md">
              Select a goal above and let our AI analyze your spending patterns to
              create a personalized plan that helps you reach your financial goals
              faster.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
