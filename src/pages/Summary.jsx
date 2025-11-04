import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Zakat", value: 6000 },
  { name: "Sadaqah", value: 4000 },
  { name: "Waqf", value: 3000 },
];

const COLORS = ["#16a34a", "#22c55e", "#4ade80"];

export default function Summary() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6 text-gray-700">
        Financial Summary
      </h1>

      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4 text-green-700">
          Donation Breakdown
        </h2>

        <div className="h-64">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
