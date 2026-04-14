import { Expense, Budget, AIInsight, CATEGORY_COLORS } from "./types";

export const INITIAL_EXPENSES: Expense[] = [
  { id: "1", title: "Grocery Store", amount: 87.5, category: "Food & Dining", date: "2025-04-01", note: "Weekly groceries" },
  { id: "2", title: "Uber Ride", amount: 18.75, category: "Transportation", date: "2025-04-02" },
  { id: "3", title: "Netflix", amount: 15.99, category: "Entertainment", date: "2025-04-03" },
  { id: "4", title: "Amazon Order", amount: 134.0, category: "Shopping", date: "2025-04-04" },
  { id: "5", title: "Doctor Visit", amount: 50.0, category: "Healthcare", date: "2025-04-05" },
  { id: "6", title: "Rent", amount: 1200.0, category: "Housing", date: "2025-04-01" },
  { id: "7", title: "Online Course", amount: 29.99, category: "Education", date: "2025-04-06" },
  { id: "8", title: "Restaurant Dinner", amount: 62.4, category: "Food & Dining", date: "2025-04-07", note: "Birthday celebration" },
  { id: "9", title: "Gas Station", amount: 55.0, category: "Transportation", date: "2025-04-08" },
  { id: "10", title: "Spotify", amount: 9.99, category: "Entertainment", date: "2025-04-09" },
  { id: "11", title: "New Shoes", amount: 89.0, category: "Shopping", date: "2025-04-10" },
  { id: "12", title: "Gym Membership", amount: 45.0, category: "Healthcare", date: "2025-04-11" },
  { id: "13", title: "Coffee Shop", amount: 24.5, category: "Food & Dining", date: "2025-04-12" },
  { id: "14", title: "Flight Tickets", amount: 320.0, category: "Travel", date: "2025-04-12" },
];

export const INITIAL_BUDGETS: Budget[] = [
  { category: "Food & Dining", limit: 300, spent: 174.4 },
  { category: "Transportation", limit: 150, spent: 73.75 },
  { category: "Entertainment", limit: 60, spent: 25.98 },
  { category: "Shopping", limit: 200, spent: 223.0 },
  { category: "Healthcare", limit: 100, spent: 95.0 },
  { category: "Housing", limit: 1200, spent: 1200.0 },
  { category: "Education", limit: 50, spent: 29.99 },
  { category: "Travel", limit: 400, spent: 320.0 },
];

export function generateAIInsights(expenses: Expense[], budgets: Budget[]): AIInsight[] {
  const insights: AIInsight[] = [];
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  const overBudget = budgets.filter((b) => b.spent > b.limit);
  overBudget.forEach((b) => {
    insights.push({
      id: `over-${b.category}`,
      type: "warning",
      title: `Over budget in ${b.category}`,
      description: `You've exceeded your ${b.category} budget by $${(b.spent - b.limit).toFixed(2)}. Consider reducing spending in this category.`,
      icon: "⚠️",
    });
  });

  const nearBudget = budgets.filter((b) => b.spent / b.limit >= 0.8 && b.spent <= b.limit);
  nearBudget.forEach((b) => {
    insights.push({
      id: `near-${b.category}`,
      type: "tip",
      title: `${b.category} budget at ${Math.round((b.spent / b.limit) * 100)}%`,
      description: `You've used ${Math.round((b.spent / b.limit) * 100)}% of your ${b.category} budget. Only $${(b.limit - b.spent).toFixed(2)} remaining.`,
      icon: "💡",
    });
  });

  if (totalSpent > 2000) {
    insights.push({
      id: "high-spending",
      type: "tip",
      title: "High monthly spending detected",
      description: `Total spending this month is $${totalSpent.toFixed(2)}. Review discretionary expenses to identify savings opportunities.`,
      icon: "📊",
    });
  }

  const categoryTotals = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  if (topCategory) {
    insights.push({
      id: "top-category",
      type: "tip",
      title: `Top spending: ${topCategory[0]}`,
      description: `${topCategory[0]} is your biggest expense at $${topCategory[1].toFixed(2)} this month. Evaluate if this aligns with your financial goals.`,
      icon: "🏆",
    });
  }

  const savingsRate = budgets.reduce((sum, b) => sum + (b.limit - b.spent), 0);
  if (savingsRate > 0) {
    insights.push({
      id: "savings",
      type: "achievement",
      title: "You're within budget!",
      description: `Great job! You have $${savingsRate.toFixed(2)} remaining across all budget categories. Consider investing the surplus.`,
      icon: "🎯",
    });
  }

  return insights.slice(0, 5);
}

export function getMonthlyData(expenses: Expense[]) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const data = months.map(() => Math.random() * 1500 + 500);
  const currentMonthTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  data[3] = currentMonthTotal;
  return { labels: months, data };
}

export function getCategoryData(expenses: Expense[]) {
  const totals = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const labels = Object.keys(totals);
  const data = labels.map((l) => totals[l]);
  const colors = labels.map((l) => CATEGORY_COLORS[l as keyof typeof CATEGORY_COLORS] || "#6b7280");

  return { labels, data, colors };
}
