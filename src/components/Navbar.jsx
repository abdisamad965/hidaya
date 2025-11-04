import { User } from "lucide-react";

export default function Navbar({ title = "Dashboard" }) {
  return (
    <header className="flex items-center justify-between bg-white shadow-sm px-6 py-4 rounded-lg mb-6">
      <h1 className="text-xl font-semibold text-gray-700">{title}</h1>

      <div className="flex items-center gap-3">
        <span className="text-gray-600 text-sm">Admin</span>
        <div className="bg-green-100 p-2 rounded-full">
          <User className="text-green-700" size={20} />
        </div>
      </div>
    </header>
  );
}
