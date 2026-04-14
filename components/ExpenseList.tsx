"use client";

import { useState } from "react";
import { Pencil, Trash2, Search, SlidersHorizontal } from "lucide-react";
import { Expense, CATEGORIES, Category, CATEGORY_COLORS } from "@/lib/types";

interface Props {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onEdit, onDelete }: Props) {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<Category | "All">("All");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");

  const filtered = expenses
    .filter((e) => {
      const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) || e.category.toLowerCase().includes(search.toLowerCase());
      const matchCategory = filterCategory === "All" || e.category === filterCategory;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === "date") return new Date(b.date).getTime() - new Date(a.date).getTime();
      return b.amount - a.amount;
    });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 text-sm transition-colors"
            placeholder="Search expenses..."
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value as Category | "All")}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
        >
          <option value="All" className="bg-gray-900">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c} className="bg-gray-900">{c}</option>
          ))}
        </select>
        <button
          onClick={() => setSortBy(sortBy === "date" ? "amount" : "date")}
          className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-400 hover:text-white text-sm transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Sort by {sortBy === "date" ? "Amount" : "Date"}
        </button>
      </div>

      <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1 scrollbar-thin">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p className="text-4xl mb-3">🔍</p>
            <p>No expenses found</p>
          </div>
        ) : (
          filtered.map((expense) => {
            const color = CATEGORY_COLORS[expense.category] || "#6b7280";
            return (
              <div key={expense.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/8 border border-white/5 hover:border-white/10 transition-all group">
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg" style={{ backgroundColor: color + "22", border: `1px solid ${color}44` }}>
                  {getCategoryEmoji(expense.category)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">{expense.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: color + "22", color }}>
                      {expense.category}
                    </span>
                    <span className="text-xs text-gray-500">{new Date(expense.date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white font-semibold">${expense.amount.toFixed(2)}</span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onEdit(expense)} className="p-1.5 rounded-lg hover:bg-indigo-500/20 text-gray-400 hover:text-indigo-400 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => onDelete(expense.id)} className="p-1.5 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
      <p className="text-xs text-gray-600 text-right">{filtered.length} of {expenses.length} expenses</p>
    </div>
  );
}

function getCategoryEmoji(category: Category): string {
  const map: Record<Category, string> = {
    "Food & Dining": "🍔",
    Transportation: "🚗",
    Entertainment: "🎬",
    Shopping: "🛍️",
    Healthcare: "🏥",
    Housing: "🏠",
    Education: "📚",
    Travel: "✈️",
    Other: "📦",
  };
  return map[category] || "💰";
}
