import { Link, useNavigate } from "react-router-dom";
import { Printer, LogOut, Plus, Clock, CheckCircle, AlertCircle } from "lucide-react";

const mockOrders = [
  {
    id: "#PRN0001",
    fileName: "report.pdf",
    status: "ready",
    date: "Today, 2:30 PM",
    amount: "RM12.50",
    copies: 5,
    color: "Color",
  },
  {
    id: "#PRN0002",
    fileName: "presentation.docx",
    status: "processing",
    date: "Today, 12:00 PM",
    amount: "RM18.75",
    copies: 10,
    color: "Black & White",
  },
  {
    id: "#PRN0003",
    fileName: "flyer.jpg",
    status: "pending",
    date: "Today, 9:45 AM",
    amount: "RM25.00",
    copies: 100,
    color: "Color",
  },
];

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock, label: "Pending" },
  processing: { color: "bg-blue-100 text-blue-800", icon: Clock, label: "Processing" },
  ready: { color: "bg-green-100 text-green-800", icon: CheckCircle, label: "Ready for Pickup" },
  issue: { color: "bg-red-100 text-red-800", icon: AlertCircle, label: "Issue" },
};

export default function Orders() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Printease</span>
          </Link>
          <nav className="flex items-center gap-3">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-6 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
            <p className="text-gray-600 mt-1">Track and manage your printing orders</p>
          </div>
          <Link
            to="/order"
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold transition"
          >
            <Plus className="w-5 h-5" />
            New Order
          </Link>
        </div>

        {/* Orders Grid */}
        {mockOrders.length > 0 ? (
          <div className="grid gap-6">
            {mockOrders.map((order) => {
              const config = statusConfig[order.status as keyof typeof statusConfig];
              const Icon = config.icon;

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 border border-gray-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {order.fileName}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">{order.date}</p>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${config.color}`}
                    >
                      <Icon className="w-4 h-4" />
                      {config.label}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-200">
                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                        Copies
                      </p>
                      <p className="text-lg font-semibold text-gray-900 mt-1">
                        {order.copies}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                        Color
                      </p>
                      <p className="text-lg font-semibold text-gray-900 mt-1">
                        {order.color}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                        Order ID
                      </p>
                      <p className="text-lg font-semibold text-gray-900 mt-1">
                        {order.id}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-2xl font-bold text-purple-600">
                      {order.amount}
                    </span>
                    <div className="flex gap-3">
                      <button className="px-4 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 font-medium transition">
                        View Details
                      </button>
                      {order.status === "ready" && (
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition">
                          Pickup
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Printer className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Orders Yet</h3>
            <p className="text-gray-600 mb-6">Start by creating your first printing order.</p>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold transition"
            >
              <Plus className="w-5 h-5" />
              Create Order
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
