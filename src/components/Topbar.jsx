import { Bell, UserCircle } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex justify-between items-center bg-white shadow-sm p-4 mb-6 rounded-lg">
      <h1 className="text-xl font-semibold text-gray-700">
        Dashboard Overview
      </h1>

      <div className="flex items-center gap-4">
        <Bell className="text-gray-600 cursor-pointer" />
        <div className="flex items-center gap-2">
          <UserCircle className="text-green-700" size={28} />
          <span className="font-medium text-gray-700">Admin</span>
        </div>
      </div>
    </div>
  );
}
