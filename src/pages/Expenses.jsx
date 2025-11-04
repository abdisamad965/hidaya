import { useState } from "react";
import expensesData from "../data/expenses";

export default function Expenses() {
  const [filter, setFilter] = useState("All");

  const filteredExpenses =
    filter === "All"
      ? expensesData
      : expensesData.filter((e) => e.category === filter);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Expenses</h1>

      {/* Filter */}
      <div className="flex items-center gap-3">
        <label className="text-sm text-gray-600 font-medium">Category:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="All">All</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Education">Education</option>
          <option value="Community">Community</option>
          <option value="Utilities">Utilities</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white shadow-md rounded-2xl overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left text-sm font-semibold text-gray-700">
                Title
              </th>
              <th className="p-3 text-left text-sm font-semibold text-gray-700">
                Amount
              </th>
              <th className="p-3 text-left text-sm font-semibold text-gray-700">
                Category
              </th>
              <th className="p-3 text-left text-sm font-semibold text-gray-700">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map((exp) => (
              <tr key={exp.id} className="border-t hover:bg-gray-50">
                <td className="p-3 text-sm text-gray-700">{exp.title}</td>
                <td className="p-3 text-sm text-gray-700">${exp.amount}</td>
                <td className="p-3 text-sm text-gray-700">{exp.category}</td>
                <td className="p-3 text-sm text-gray-700">{exp.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
