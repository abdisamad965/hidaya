import { Outlet, Link } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white p-6">
        <h2 className="text-2xl font-bold mb-6">Trust Fund</h2>
        <nav className="flex flex-col gap-4">
          <Link to="/dashboard" className="hover:underline">
            Dashboard
          </Link>
          <Link to="/dashboard/donations" className="hover:underline">
            Donations
          </Link>
          <Link to="/dashboard/expenses" className="hover:underline">
            Expenses
          </Link>
          <Link to="/dashboard/summary" className="hover:underline">
            Summary
          </Link>
          <Link to="/dashboard/reports" className="hover:underline">
            Reports
          </Link>
          <Link to="/dashboard/settings" className="hover:underline">
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-gray-50 p-10">
        <Outlet />
      </main>
    </div>
  );
}
