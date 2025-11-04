import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  HandCoins,
  Wallet,
  BarChart3,
  Settings as SettingsIcon,
  FileBarChart,
} from "lucide-react";

export default function Sidebar() {
  const linkClass =
    "flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-600 transition text-white";
  const activeClass = "bg-green-700";

  return (
    <div className="w-64 min-h-screen bg-green-800 text-white p-6">
      <h2 className="text-2xl font-bold mb-8">Trust Fund</h2>

      <nav className="flex flex-col gap-3">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/donations"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <HandCoins size={20} />
          Donations
        </NavLink>

        <NavLink
          to="/dashboard/expenses"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <Wallet size={20} />
          Expenses
        </NavLink>

        <NavLink
          to="/dashboard/summary"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <BarChart3 size={20} />
          Summary
        </NavLink>

        <NavLink
          to="/dashboard/reports"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <FileBarChart size={20} />
          Reports
        </NavLink>

        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <SettingsIcon size={20} />
          Settings
        </NavLink>
      </nav>
    </div>
  );
}
