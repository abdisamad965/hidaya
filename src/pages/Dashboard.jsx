import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const summaryData = [
  { month: "Jan", donations: 4000, expenses: 2400 },
  { month: "Feb", donations: 3000, expenses: 1398 },
  { month: "Mar", donations: 5000, expenses: 2800 },
  { month: "Apr", donations: 4500, expenses: 2100 },
  { month: "May", donations: 4800, expenses: 2600 },
];

const pieData = [
  { name: "Zakat", value: 4000 },
  { name: "Sadaqah", value: 3000 },
  { name: "Fundraiser", value: 2000 },
];

const COLORS = ["#16a34a", "#f59e0b", "#3b82f6"];

export default function Dashboard() {
  return (
    <div>
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6 text-gray-700">
        Dashboard Overview
      </h1>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500 text-sm">Total Donations</h2>
          <p className="text-2xl font-bold text-green-600">Ksh 25,000</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500 text-sm">Total Expenses</h2>
          <p className="text-2xl font-bold text-red-500">Ksh 11,200</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500 text-sm">Net Balance</h2>
          <p className="text-2xl font-bold text-blue-600">Ksh 13,800</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line chart */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Donations vs Expenses
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={summaryData}>
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="donations"
                stroke="#16a34a"
                strokeWidth={3}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#ef4444"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Donation Sources
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
