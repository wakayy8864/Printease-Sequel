import { Link, useNavigate } from "react-router-dom";
import { Printer, LogOut, BarChart3, TrendingUp, Users, ShoppingCart } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sample sales data
const salesData = [
  { day: "Mon", sales: 520, orders: 28 },
  { day: "Tue", sales: 380, orders: 22 },
  { day: "Wed", sales: 750, orders: 42 },
  { day: "Thu", sales: 610, orders: 35 },
  { day: "Fri", sales: 680, orders: 38 },
  { day: "Sat", sales: 720, orders: 40 },
  { day: "Sun", sales: 540, orders: 25 },
];

// Customer preferences data
const preferencesData = [
  { name: "A4 + B&W + Single", value: 35, customers: 245 },
  { name: "A4 + Color + Double", value: 28, customers: 196 },
  { name: "A3 + Color + Binding", value: 22, customers: 154 },
  { name: "A4 + B&W + Laminating", value: 15, customers: 105 },
];

// Revenue by configuration
const revenueData = [
  { config: "B&W Single", revenue: 580 },
  { config: "B&W Double", revenue: 620 },
  { config: "Color Single", revenue: 750 },
  { config: "Color Double", revenue: 880 },
  { config: "With Binding", revenue: 520 },
  { config: "With Laminating", revenue: 850 },
];

const COLORS = ["#7c3aed", "#ec4899", "#f59e0b", "#10b981"];

export default function StaffDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const stats = [
    {
      label: "Total Orders This Week",
      value: "230",
      change: "+12%",
      icon: ShoppingCart,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Total Revenue",
      value: "RM4,680",
      change: "+8%",
      icon: TrendingUp,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Active Customers",
      value: "185",
      change: "+5%",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Avg Order Value",
      value: "RM20.35",
      change: "+3%",
      icon: BarChart3,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">Printease Analytics</span>
              <p className="text-xs text-gray-600">Staff Dashboard</p>
            </div>
          </div>
          <nav className="flex items-center gap-3">
            <Link
              to="/staff"
              className="px-6 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition"
            >
              Dashboard
            </Link>
            <Link
              to="/staff/orders"
              className="px-6 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition"
            >
              Manage Orders
            </Link>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-lg shadow p-6 border border-gray-200">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                    <p className="text-sm text-green-600 font-medium mt-2">{stat.change} from last week</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Sales & Orders Chart */}
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Sales & Orders</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="sales"
                  stroke="#7c3aed"
                  name="Sales (RM)"
                  strokeWidth={2}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="orders"
                  stroke="#10b981"
                  name="Orders"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Customer Preferences Pie Chart */}
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Favorite Configurations</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={preferencesData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} (${value}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {preferencesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue by Configuration */}
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Configuration Type</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="config" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#7c3aed" name="Revenue (RM)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Top Configuration</h3>
            <p className="text-2xl font-bold text-purple-600">A4 + B&W + Single</p>
            <p className="text-sm text-gray-600 mt-2">80 customers chose this</p>
            <p className="text-xs text-gray-500 mt-4">35% of all orders</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Peak Order Time</h3>
            <p className="text-2xl font-bold text-green-600">Wednesday</p>
            <p className="text-sm text-gray-600 mt-2">42 orders received</p>
            <p className="text-xs text-gray-500 mt-4">RM750 daily revenue</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Finishing Services</h3>
            <p className="text-2xl font-bold text-orange-600">RM1,050</p>
            <p className="text-sm text-gray-600 mt-2">Laminating most popular</p>
            <p className="text-xs text-gray-500 mt-4">22% of total revenue</p>
          </div>
        </div>
      </div>
    </div>
  );
}
