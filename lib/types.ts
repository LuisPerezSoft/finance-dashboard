export type Category =
  | "Food & Dining"
  | "Transportation"
  | "Entertainment"
  | "Shopping"
  | "Healthcare"
  | "Housing"
  | "Education"
  | "Travel"
  | "Other";

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
  note?: string;
}

export interface Budget {
  category: Category;
  limit: number;
  spent: number;
}

export interface AIInsight {
  id: string;
  type: "warning" | "tip" | "achievement";
  title: string;
  description: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  "Food & Dining",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Healthcare",
  "Housing",
  "Education",
  "Travel",
  "Other",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  "Food & Dining": "#f97316",
  Transportation: "#3b82f6",
  Entertainment: "#a855f7",
  Shopping: "#ec4899",
  Healthcare: "#22c55e",
  Housing: "#14b8a6",
  Education: "#eab308",
  Travel: "#06b6d4",
  Other: "#6b7280",
};
