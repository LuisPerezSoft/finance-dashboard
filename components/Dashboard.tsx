"use client";

import { useState, useEffect, useCallback } from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
  Plus,
  LayoutDashboard,
  List,
  BarChart2,
  Lightbulb,
  Wallet,
} from "lucide-react";
import StatsCard from "./StatsCard";
import ExpenseChart from "./ExpenseChart";
import ExpenseList from "./ExpenseList";
import ExpenseModal from "./ExpenseModal";
import BudgetTracker from "./BudgetTracker";
import AIInsights from "./AIInsights";
import { Expense, Budget } from "@/lib/types";
import { generateAIInsights } from "@/lib/data";
import { getExpenses, saveExpenses, getBudgets } from "@/lib/storage";

type Tab = "overview" | "expenses" | "charts" | "insights" | "budget";

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>();
  const [insightLoading, setInsightLoading] = useState(false);
  const [insights, setInsights] = useState(generateAIInsights([], []));

  useEffect(() => {
    const exp = getExpenses();
    const bud = getBudgets();
    setExpenses(exp);
    setBudgets(bud);
    setInsights(generateAIInsights(exp, bud));
  }, []);

  const handleSaveExpense = useCallback(
    (expense: Expense) => {
      const updated = editingExpense
        ? expenses.map((e) => (e.id === expense.id ? expense : e))
        : [expense, ...expenses];
      setExpenses(updated);
      saveExpenses(updated);
      setInsights(generateAIInsights(updated, budgets));
      setShowModal(false);
      setEditingExpense(undefined);
    },
    [expenses, budgets, editingExpense]
  );

  const handleDeleteExpense = useCallback(
    (id: string) => {
      const updated = expenses.filter((e) => e.id !== id);
      setExpenses(updated);
      saveExpenses(updated);
      setInsights(generateAIInsights(updated, budgets));
    },
    [expenses, budgets]
  );

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setShowModal(true);
  };

  const refreshInsights = () => {
    setInsightLoading(true);
    setTimeout(() => {
      setInsights(generateAIInsights(expenses, budgets));
      setInsightLoading(false);
    }, 1500);
  };

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const avgExpense = expenses.length > 0 ? totalSpent / expenses.length : 0;
  const overBudgetCount = budgets.filter((b) => b.spent > b.limit).length;

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "expenses", label: "Expenses", icon: <List className="w-4 h-4" /> },
    { id: "charts", label: "Charts", icon: <BarChart2 className="w-4 h-4" /> },
    { id: "insights", label: "AI Insights", icon: <Lightbulb className="w-4 h-4" /> },
    { id: "budget", label: "Budget", icon: <Target className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#080c14]">
      {/* Ambient glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-40 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Finance Dashboard</h1>
              <p className="text-sm text-gray-500">April 2025 · Smart Tracker</p>
            </div>
          </div>
          <button
            onClick={() => { setEditingExpense(undefined); setShowModal(true); }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/30 hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Expense</span>
          </button>
        </div>

        {/* Nav Tabs */}
        <div className="flex gap-1 p-1 glass-card rounded-2xl mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap flex-1 justify-center ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Stats Cards (always visible) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatsCard
            title="Total Spent"
            value={`$${totalSpent.toFixed(0)}`}
            subtitle="This month"
            icon={DollarSign}
            trend={{ value: "12%", positive: false }}
            color="from-indigo-500 to-indigo-700"
          />
          <StatsCard
            title="Total Budget"
            value={`$${totalBudget.toFixed(0)}`}
            subtitle="Monthly limit"
            icon={Target}
            trend={{ value: `${((totalSpent / totalBudget) * 100).toFixed(0)}% used`, positive: totalSpent < totalBudget }}
            color="from-purple-500 to-purple-700"
          />
          <StatsCard
            title="Avg Expense"
            value={`$${avgExpense.toFixed(0)}`}
            subtitle={`${expenses.length} transactions`}
            icon={TrendingUp}
            color="from-blue-500 to-blue-700"
          />
          <StatsCard
            title="Over Budget"
            value={`${overBudgetCount}`}
            subtitle="categories exceeded"
            icon={TrendingDown}
            trend={overBudgetCount > 0 ? { value: "Action needed", positive: false } : { value: "All good!", positive: true }}
            color={overBudgetCount > 0 ? "from-red-500 to-red-700" : "from-green-500 to-green-700"}
          />
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Monthly Trend</h2>
              <ExpenseChart expenses={expenses} type="line" />
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">By Category</h2>
              <ExpenseChart expenses={expenses} type="doughnut" />
            </div>
            <div className="lg:col-span-2 glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Recent Expenses</h2>
              <ExpenseList expenses={expenses.slice(0, 5)} onEdit={handleEditExpense} onDelete={handleDeleteExpense} />
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Budget Status</h2>
              <BudgetTracker budgets={budgets} />
            </div>
          </div>
        )}

        {activeTab === "expenses" && (
          <div className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">All Expenses</h2>
              <span className="text-sm text-gray-500">{expenses.length} total</span>
            </div>
            <ExpenseList expenses={expenses} onEdit={handleEditExpense} onDelete={handleDeleteExpense} />
          </div>
        )}

        {activeTab === "charts" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Monthly Spending Trend</h2>
              <ExpenseChart expenses={expenses} type="line" />
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Spending by Category</h2>
              <ExpenseChart expenses={expenses} type="doughnut" />
            </div>
            <div className="lg:col-span-2 glass-card rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Category Comparison</h2>
              <ExpenseChart expenses={expenses} type="bar" />
            </div>
          </div>
        )}

        {activeTab === "insights" && (
          <div className="glass-card rounded-2xl p-6 max-w-2xl mx-auto">
            <h2 className="text-lg font-semibold text-white mb-6">AI Financial Insights</h2>
            <AIInsights insights={insights} onRefresh={refreshInsights} loading={insightLoading} />
          </div>
        )}

        {activeTab === "budget" && (
          <div className="glass-card rounded-2xl p-6 max-w-2xl mx-auto">
            <h2 className="text-lg font-semibold text-white mb-6">Budget Tracker</h2>
            <BudgetTracker budgets={budgets} />
          </div>
        )}
      </div>

      {showModal && (
        <ExpenseModal
          expense={editingExpense}
          onSave={handleSaveExpense}
          onClose={() => { setShowModal(false); setEditingExpense(undefined); }}
        />
      )}
    </div>
  );
}
