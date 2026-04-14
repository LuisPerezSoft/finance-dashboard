"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Doughnut, Bar } from "react-chartjs-2";
import { Expense } from "@/lib/types";
import { getMonthlyData, getCategoryData } from "@/lib/data";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface Props {
  expenses: Expense[];
  type: "line" | "doughnut" | "bar";
}

const tooltipBase = {
  backgroundColor: "rgba(17, 25, 40, 0.9)",
  borderColor: "rgba(255,255,255,0.1)",
  borderWidth: 1,
  titleColor: "#fff",
  bodyColor: "#9ca3af",
};

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: { color: "#9ca3af", font: { size: 12 } },
    },
    tooltip: {
      ...tooltipBase,
      callbacks: {
        label: (context: { parsed: { y?: number }; formattedValue?: string }) => {
          const val = context.parsed?.y ?? Number(context.formattedValue ?? 0);
          return ` $${val.toFixed(2)}`;
        },
      },
    },
  },
  scales: {
    x: { ticks: { color: "#6b7280" }, grid: { color: "rgba(255,255,255,0.05)" } },
    y: { ticks: { color: "#6b7280", callback: (v: number | string) => `$${v}` }, grid: { color: "rgba(255,255,255,0.05)" } },
  },
};

export default function ExpenseChart({ expenses, type }: Props) {
  const monthly = getMonthlyData(expenses);
  const category = getCategoryData(expenses);

  if (type === "line") {
    const data = {
      labels: monthly.labels,
      datasets: [
        {
          label: "Monthly Spending",
          data: monthly.data,
          borderColor: "#6366f1",
          backgroundColor: "rgba(99,102,241,0.1)",
          fill: true,
          tension: 0.4,
          pointBackgroundColor: "#6366f1",
          pointRadius: 4,
        },
      ],
    };
    return (
      <div className="h-64">
        <Line data={data} options={{ ...baseOptions } as Parameters<typeof Line>[0]["options"]} />
      </div>
    );
  }

  if (type === "doughnut") {
    const data = {
      labels: category.labels,
      datasets: [
        {
          data: category.data,
          backgroundColor: category.colors.map((c) => c + "cc"),
          borderColor: category.colors,
          borderWidth: 2,
          hoverOffset: 8,
        },
      ],
    };
    const opts = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "right" as const, labels: { color: "#9ca3af", font: { size: 11 }, padding: 12 } },
        tooltip: {
          ...tooltipBase,
          callbacks: {
            label: (context: { formattedValue?: string }) => ` $${Number(context.formattedValue ?? 0).toFixed(2)}`,
          },
        },
      },
      cutout: "65%",
    };
    return (
      <div className="h-64">
        <Doughnut data={data} options={opts} />
      </div>
    );
  }

  const data = {
    labels: category.labels,
    datasets: [
      {
        label: "Spending by Category",
        data: category.data,
        backgroundColor: category.colors.map((c) => c + "99"),
        borderColor: category.colors,
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };
  return (
    <div className="h-64">
      <Bar data={data} options={{ ...baseOptions } as Parameters<typeof Bar>[0]["options"]} />
    </div>
  );
}
