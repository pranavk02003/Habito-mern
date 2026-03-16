import React from "react";
import { useSelector } from "react-redux";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";

const Stats = () => {

  const habits = useSelector((state) => state.habits?.habits || []);

  const completed = habits.filter((h) => h.completed).length;

  const completionRate =
    habits.length === 0 ? 0 : Math.round((completed / habits.length) * 100);

  const remaining = habits.length - completed;

  const chartData = [
    { name: "Completed", value: completed },
    { name: "Remaining", value: remaining }
  ];

  /* Dummy data for heatmap */
  const heatmapData = [
    { date: "2026-03-10", count: 1 },
    { date: "2026-03-11", count: 2 },
    { date: "2026-03-12", count: 3 },
    { date: "2026-03-13", count: 1 },
    { date: "2026-03-14", count: 2 },
    { date: "2026-03-15", count: 3 },
    { date: "2026-03-16", count: 4 },
    { date: "2026-03-17", count: 2 }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 pb-32 animate-fadeIn">

      <h1 className="text-2xl font-bold text-center mb-6">
        Habit Statistics
      </h1>

      {/* Summary Cards */}

      <div className="grid grid-cols-3 gap-4 mb-8">

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-gray-500 text-sm">Total Habits</p>
          <p className="text-xl font-bold">{habits.length}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-gray-500 text-sm">Completed Today</p>
          <p className="text-xl font-bold">{completed}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-gray-500 text-sm">Completion Rate</p>
          <p className="text-xl font-bold">{completionRate}%</p>
        </div>

      </div>

      {/* Chart */}

      <div className="bg-white p-6 rounded-xl shadow mb-10">

        <h2 className="text-lg font-semibold mb-4">
          Habit Completion Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={chartData}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="value"
              fill="#f97316"
              radius={[6,6,0,0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Heatmap */}

      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-lg font-semibold mb-4">
          Habit Activity Calendar
        </h2>

        <CalendarHeatmap
          startDate={new Date("2026-01-01")}
          endDate={new Date("2026-12-31")}
          values={heatmapData}
          classForValue={(value) => {
            if (!value) return "color-empty";
            if (value.count >= 4) return "color-scale-4";
            if (value.count >= 3) return "color-scale-3";
            if (value.count >= 2) return "color-scale-2";
            if (value.count >= 1) return "color-scale-1";
            return "color-empty";
          }}
        />

      </div>

    </div>
  );
};

export default Stats;