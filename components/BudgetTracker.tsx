"use client";

import { Budget, CATEGORY_COLORS } from "@/lib/types";

interface Props {
  budgets: Budget[];
}

export default function BudgetTracker({ budgets }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {budgets.map((budget) => {
        const pct = Math.min((budget.spent / budget.limit) * 100, 100);
        const color = CATEGORY_COLORS[budget.category] || "#6b7280";
        const isOver = budget.spent > budget.limit;

        return (
          <div key={budget.category} className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">{budget.category}</span>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-semibold ${isOver ? "text-red-400" : "text-white"}`}>
                  ${budget.spent.toFixed(0)}
                </span>
                <span className="text-xs text-gray-500">/ ${budget.limit.toFixed(0)}</span>
                {isOver && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400">Over</span>
                )}
              </div>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${pct}%`,
                  backgroundColor: isOver ? "#ef4444" : color,
                  boxShadow: `0 0 8px ${isOver ? "#ef444466" : color + "66"}`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
