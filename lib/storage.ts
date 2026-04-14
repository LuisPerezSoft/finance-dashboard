import { Expense, Budget } from "./types";
import { INITIAL_EXPENSES, INITIAL_BUDGETS } from "./data";

const EXPENSES_KEY = "finance_expenses";
const BUDGETS_KEY = "finance_budgets";

export function getExpenses(): Expense[] {
  if (typeof window === "undefined") return INITIAL_EXPENSES;
  const stored = localStorage.getItem(EXPENSES_KEY);
  if (!stored) {
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(INITIAL_EXPENSES));
    return INITIAL_EXPENSES;
  }
  return JSON.parse(stored);
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

export function getBudgets(): Budget[] {
  if (typeof window === "undefined") return INITIAL_BUDGETS;
  const stored = localStorage.getItem(BUDGETS_KEY);
  if (!stored) {
    localStorage.setItem(BUDGETS_KEY, JSON.stringify(INITIAL_BUDGETS));
    return INITIAL_BUDGETS;
  }
  return JSON.parse(stored);
}

export function saveBudgets(budgets: Budget[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(BUDGETS_KEY, JSON.stringify(budgets));
}
