import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Printer, LogOut, Clock, AlertCircle, CheckCircle, Printer as PrinterIcon, X } from "lucide-react";

interface StaffOrder {
  id: string;
  customerName: string;
  fileName: string;
  status: "pending" | "processing" | "ready" | "completed";
  copies: number;
  color: string;
  sides: string;
  finishing: string;
  uploadTime: string;
  paymentStatus: string;
}

const mockStaffOrders: StaffOrder[] = [
  {
    id: "#PRN0001",
    customerName: "John Doe",
    fileName: "report.pdf",
    status: "ready",
    copies: 5,
    color: "Color",
    sides: "Double-sided",
    finishing: "Binding",
    uploadTime: "2:30 PM",
    paymentStatus: "Paid",
  },
  {
    id: "#PRN0002",
    customerName: "Jane Smith",
    fileName: "presentation.docx",
    status: "processing",
    copies: 10,
    color: "Black & White",
    sides: "Single-sided",
    finishing: "None",
    uploadTime: "12:00 PM",
    paymentStatus: "Paid",
  },
  {
    id: "#PRN0003",
    customerName: "Bob Johnson",
    fileName: "flyer.jpg",
    status: "pending",
    copies: 100,
    color: "Color",
    sides: "Single-sided",
    finishing: "Laminating",
    uploadTime: "9:45 AM",
    paymentStatus: "Pending",
  },
];

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", label: "Pending", icon: Clock },
  processing: { color: "bg-blue-100 text-blue-800", label: "Processing", icon: PrinterIcon },
  ready: { color: "bg-green-100 text-green-800", label: "Ready for Pickup", icon: CheckCircle },
  completed: { color: "bg-gray-100 text-gray-800", label: "Completed", icon: CheckCircle },
};

export default function Staff() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<StaffOrder[]>(mockStaffOrders);
  const [selectedOrder, setSelectedOrder] = useState<StaffOrder | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [shopClosed, setShopClosed] = useState(false);
  const [closureReason, setClosureReason] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    navigate("/");
  };

  const toggleShopClosure = () => {
    if (shopClosed) {
      setShopClosed(false);
      setClosureReason("");
      localStorage.removeItem("shopClosed");
      localStorage.removeItem("closureReason");
    } else {
      setShopClosed(true);
      localStorage.setItem("shopClosed", "true");
      if (closureReason) {
        localStorage.setItem("closureReason", closureReason);
      }
    }
  };

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus as StaffOrder["status"] } : order
      )
    );
    setSelectedOrder(null);
  };

  const filteredOrders = orders.filter(
    (order) => filterStatus === "all" || order.status === filterStatus
  );

  const stats = {
    pending: orders.filter((o) => o.status === "pending").length,
    processing: orders.filter((o) => o.status === "processing").length,
    ready: orders.filter((o) => o.status === "ready").length,
    completed: orders.filter((o) => o.status === "completed").length,
  };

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
              <span className="text-xl font-bold text-gray-900">Printease Orders</span>
              <p className="text-xs text-gray-600">Order Management</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/staff"
              className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium"
            >
              ← Back to Analytics
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-gray-900"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Shop Closure Banner */}
        {shopClosed && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex justify-between items-start">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900">Shop Closed Today</h3>
                <p className="text-sm text-red-800 mt-1">{closureReason || "No new orders are being accepted today."}</p>
              </div>
            </div>
            <button
              onClick={() => setShopClosed(false)}
              className="text-red-600 hover:text-red-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Shop Closure Toggle */}
        <div className="mb-6 bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-gray-900">Shop Status</h3>
              <p className="text-sm text-gray-600 mt-1">
                {shopClosed ? "Currently CLOSED - Customers cannot place orders" : "Currently OPEN - Accepting orders"}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {!shopClosed ? (
                <button
                  onClick={toggleShopClosure}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition"
                >
                  Close Shop
                </button>
              ) : (
                <button
                  onClick={toggleShopClosure}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
                >
                  Reopen Shop
                </button>
              )}
            </div>
          </div>
          {!shopClosed && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <label className="text-sm font-medium text-gray-900 block mb-2">
                Closure reason (shown to customers):
              </label>
              <input
                type="text"
                value={closureReason}
                onChange={(e) => {
                  setClosureReason(e.target.value);
                  localStorage.setItem("closureReason", e.target.value);
                }}
                placeholder="e.g., Maintenance, Holiday, Emergency"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Pending", count: stats.pending, color: "bg-yellow-100 text-yellow-700" },
            { label: "Processing", count: stats.processing, color: "bg-blue-100 text-blue-700" },
            { label: "Ready for Pickup", count: stats.ready, color: "bg-green-100 text-green-700" },
            { label: "Completed", count: stats.completed, color: "bg-gray-100 text-gray-700" },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.color} rounded-lg p-4`}>
              <p className="text-sm font-medium opacity-75">{stat.label}</p>
              <p className="text-3xl font-bold mt-1">{stat.count}</p>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex gap-2 border-b border-gray-200">
          {[
            { id: "all", label: "All Orders" },
            { id: "pending", label: "Pending" },
            { id: "processing", label: "Processing" },
            { id: "ready", label: "Ready for Pickup" },
            { id: "completed", label: "Completed" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              className={`px-4 py-3 font-medium text-sm transition border-b-2 ${
                filterStatus === tab.id
                  ? "border-purple-600 text-purple-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const config = statusConfig[order.status];
            const Icon = config.icon;

            return (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 border border-gray-200 cursor-pointer"
                onClick={() => setSelectedOrder(order)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {order.id}
                      </h3>
                      <span className="text-sm text-gray-600">
                        {order.customerName}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {order.fileName} • Uploaded {order.uploadTime}
                    </p>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${config.color}`}
                  >
                    <Icon className="w-4 h-4" />
                    {config.label}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-4 border-t border-gray-200 border-b">
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase">Copies</p>
                    <p className="font-semibold text-gray-900 mt-1">{order.copies}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase">Color</p>
                    <p className="font-semibold text-gray-900 mt-1">{order.color}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase">Sides</p>
                    <p className="font-semibold text-gray-900 mt-1">{order.sides}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase">Finishing</p>
                    <p className="font-semibold text-gray-900 mt-1">{order.finishing}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase">Payment</p>
                    <p
                      className={`font-semibold mt-1 ${
                        order.paymentStatus === "Paid"
                          ? "text-green-600"
                          : "text-orange-600"
                      }`}
                    >
                      {order.paymentStatus}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex gap-3">
                  {order.status !== "completed" && (
                    <>
                      {order.status === "pending" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(order.id, "processing");
                          }}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
                        >
                          Start Processing
                        </button>
                      )}
                      {order.status === "processing" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(order.id, "ready");
                          }}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
                        >
                          Mark Ready for Pickup
                        </button>
                      )}
                      {order.status === "ready" && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateOrderStatus(order.id, "completed");
                          }}
                          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition"
                        >
                          Mark Completed
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Orders Found
            </h3>
            <p className="text-gray-600">
              No orders with the selected filter status.
            </p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedOrder.id}</h2>
                <p className="text-gray-600 mt-1">Customer: {selectedOrder.customerName}</p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <h3 className="font-semibold text-gray-900">Order Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 font-medium">File</p>
                    <p className="text-gray-900 font-semibold">{selectedOrder.fileName}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium">Status</p>
                    <p className="text-gray-900 font-semibold">{statusConfig[selectedOrder.status].label}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium">Paper Size</p>
                    <p className="text-gray-900 font-semibold">A4</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium">Copies</p>
                    <p className="text-gray-900 font-semibold">{selectedOrder.copies}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium">Color Mode</p>
                    <p className="text-gray-900 font-semibold">{selectedOrder.color}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium">Sides</p>
                    <p className="text-gray-900 font-semibold">{selectedOrder.sides}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium">Finishing</p>
                    <p className="text-gray-900 font-semibold">{selectedOrder.finishing}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 font-medium">Payment</p>
                    <p className="text-gray-900 font-semibold">{selectedOrder.paymentStatus}</p>
                  </div>
                </div>
              </div>

              {selectedOrder.status !== "completed" && (
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition"
                  >
                    Close
                  </button>
                  {selectedOrder.status === "pending" && (
                    <button
                      onClick={() => updateOrderStatus(selectedOrder.id, "processing")}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
                    >
                      Start Processing
                    </button>
                  )}
                  {selectedOrder.status === "processing" && (
                    <button
                      onClick={() => updateOrderStatus(selectedOrder.id, "ready")}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
                    >
                      Mark Ready
                    </button>
                  )}
                  {selectedOrder.status === "ready" && (
                    <button
                      onClick={() => updateOrderStatus(selectedOrder.id, "completed")}
                      className="flex-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition"
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
