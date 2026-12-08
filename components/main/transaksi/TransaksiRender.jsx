"use client";

import { useState } from "react";

import TransactionOverview from "./TransactionOverview";
import TransactionList from "./TransactionList";

export default function TransaksiRender() {
  const currentDate = new Date();

  const [selectedYear, setSelectedYear] = useState(
    String(currentDate.getFullYear()),
  );

  const [selectedMonth, setSelectedMonth] = useState(
    String(currentDate.getMonth() + 1),
  );

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <TransactionOverview
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
      />

      <TransactionList
        selectedYear={selectedYear}
        selectedMonth={selectedMonth}
      />
    </div>
  );
}
