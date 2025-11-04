import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleDashboard = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
      navigate("/dashboard/summary");
    } else {
      alert("Please log in first to access the dashboard.");
      navigate("/login");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-green-100 to-green-300">
      <h1 className="text-4xl font-bold text-green-700 mb-4">
        Markaz Hidaya Trust Fund System
      </h1>
      <p className="text-lg text-gray-700 mb-8">
        Welcome — please log in to access the dashboard.
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => navigate("/login")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
        >
          Login
        </button>

        <button
          onClick={handleDashboard}
          className="bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-all"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
