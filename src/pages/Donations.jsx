import { useState } from "react";
import Navbar from "../components/Navbar";
import Table from "../components/Table";
import donationsData from "../data/donation";
import ProgressBar from "../components/ProgressBar";

export default function Donations() {
  const [category, setCategory] = useState("All");

  const filteredDonations =
    category === "All"
      ? donationsData
      : donationsData.filter((d) => d.category === category);

  const totalRaised = donationsData.reduce((acc, d) => acc + d.amount, 0);
  const goal = 100000; // mock goal
  const percentage = Math.min((totalRaised / goal) * 100, 100);

  return (
    <div>
      <Navbar title="Donations Overview" />

      <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
        <h2 className="text-lg font-semibold mb-2">
          Overall Donation Progress
        </h2>
        <ProgressBar percentage={percentage} />
        <p className="text-sm text-gray-600 mt-2">
          KSh {totalRaised.toLocaleString()} raised of KSh{" "}
          {goal.toLocaleString()}
        </p>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          Recent Donations
        </h2>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none"
        >
          <option>All</option>
          <option>Zakat</option>
          <option>Sadaqah</option>
          <option>Waqf</option>
        </select>
      </div>

      <Table headers={["Donor", "Amount", "Category", "Date"]}>
        {filteredDonations.map((donation) => (
          <tr key={donation.id} className="border-t hover:bg-gray-50">
            <td className="px-6 py-3">{donation.donor}</td>
            <td className="px-6 py-3">
              KSh {donation.amount.toLocaleString()}
            </td>
            <td className="px-6 py-3">{donation.category}</td>
            <td className="px-6 py-3">{donation.date}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
