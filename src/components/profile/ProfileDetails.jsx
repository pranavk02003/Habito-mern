import React from "react";
import { useSelector } from "react-redux";
import { User } from "lucide-react";

const ProfileDetails = () => {

  const habits = useSelector((state) => state.habits?.habits || []);

  const completed = habits.filter(h => h.completed).length;

  const completionRate =
    habits.length === 0 ? 0 : Math.round((completed / habits.length) * 100);

  const bestStreak =
    habits.length === 0
      ? 0
      : Math.max(...habits.map(h => h.streak || 0));

  return (
    <div>

      <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center mb-8">

        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-3">
          <User size={32} className="text-orange-500" />
        </div>

        <h2 className="text-lg font-semibold">
          Habit Builder
        </h2>

        <p className="text-gray-500 text-sm">
          Building consistency every day 
        </p>

      </div>

      <div className="grid grid-cols-2 gap-4">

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

        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-gray-500 text-sm">Best Streak</p>
          <p className="text-xl font-bold">{bestStreak} 🔥</p>
        </div>

      </div>

    </div>
  );
};

export default ProfileDetails;