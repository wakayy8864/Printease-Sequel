import { Link, useNavigate } from "react-router-dom";
import { Printer, LogOut } from "lucide-react";

interface StaffHeaderProps {
  title: string;
  subtitle: string;
}

export default function StaffHeader({ title, subtitle }: StaffHeaderProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <Printer className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-gray-900">{title}</span>
            <p className="text-xs text-gray-600">{subtitle}</p>
          </div>
        </div>
        <nav className="flex items-center gap-2">
          <Link
            to="/staff"
            className="px-6 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-purple-50 transition"
          >
            Dashboard
          </Link>
          <Link
            to="/staff/orders"
            className="px-6 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-purple-50 transition"
          >
            Manage Orders
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-6 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-purple-50 transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
