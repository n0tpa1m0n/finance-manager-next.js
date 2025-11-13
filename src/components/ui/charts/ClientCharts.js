"use client";

import dynamic from "next/dynamic";

const IncomeExpenseChart = dynamic(() => import("./IncomeExpenseChart"), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] animate-pulse bg-gray-100 rounded-lg" />
  ),
});

const LineChart = dynamic(() => import("./LineChart"), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] animate-pulse bg-gray-100 rounded-lg" />
  ),
});

const PieChart = dynamic(() => import("./PieChart"), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] animate-pulse bg-gray-100 rounded-lg" />
  ),
});

export { IncomeExpenseChart, LineChart, PieChart };
