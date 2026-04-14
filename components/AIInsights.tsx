"use client";

import { Sparkles, RefreshCw } from "lucide-react";
import { AIInsight } from "@/lib/types";

interface Props {
  insights: AIInsight[];
  onRefresh: () => void;
  loading: boolean;
}

const TYPE_STYLES = {
  warning: "border-yellow-500/30 bg-yellow-500/5",
  tip: "border-blue-500/30 bg-blue-500/5",
  achievement: "border-green-500/30 bg-green-500/5",
};

export default function AIInsights({ insights, onRefresh, loading }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span className="text-sm text-gray-400">AI-powered analysis</span>
        </div>
        <button
          onClick={onRefresh}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-indigo-400 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3 max-h-96 overflow-y-auto pr-1">
          {insights.map((insight) => (
            <div key={insight.id} className={`p-4 rounded-xl border ${TYPE_STYLES[insight.type]} transition-all`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{insight.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-white">{insight.title}</p>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
          {insights.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p className="text-3xl mb-2">🤖</p>
              <p className="text-sm">No insights available yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
