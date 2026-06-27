import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Upload, FileUp, Printer, LogOut, ShoppingCart, CheckCircle, X, ArrowLeft, AlertCircle } from "lucide-react";

interface OrderConfig {
  paperSize: string;
  color: string;
  copies: number;
  sides: string;
  finishing: string;
}

export default function Order() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [config, setConfig] = useState<OrderConfig>({
    paperSize: "A4",
    color: "black-white",
    copies: 1,
    sides: "single",
    finishing: "none",
  });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const shopClosed = localStorage.getItem("shopClosed") === "true";
  const closureReason = localStorage.getItem("closureReason") || "";

  const calculatePrice = () => {
    const basePrice = 0.5; // Per page
    const colorMultiplier = config.color === "black-white" ? 1 : 2;
    const sidesMultiplier = config.sides === "double" ? 1.2 : 1;
    const finishingCost = config.finishing === "binding" ? 5 : config.finishing === "laminating" ? 3 : 0;

    return ((basePrice * colorMultiplier * sidesMultiplier * config.copies) + finishingCost).toFixed(2);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type and size
      const validTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "image/jpeg", "image/png"];
      const maxSize = 50 * 1024 * 1024; // 50MB

      if (!validTypes.includes(file.type)) {
        alert("Please upload a valid file (PDF, DOCX, JPG, PNG)");
        return;
      }
      if (file.size > maxSize) {
        alert("File size must be less than 50MB");
        return;
      }
      setUploadedFile(file);
    }
  };

  const validateAndSetFile = (file: File) => {
    const validTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "image/jpeg", "image/png"];
    const maxSize = 50 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      alert("Please upload a valid file (PDF, DOCX, JPG, PNG)");
      return;
    }
    if (file.size > maxSize) {
      alert("File size must be less than 50MB");
      return;
    }
    setUploadedFile(file);
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
  };

  const handleSubmitOrder = () => {
    if (!uploadedFile) {
      alert("Please upload a file first");
      return;
    }
    // In production, this would send to backend
    alert("Order placed successfully! You will receive a confirmation email shortly.");
    navigate("/orders");
  };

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
            <Link to="/orders" className="flex items-center gap-2 px-6 py-3 text-gray-700 hover:text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition">
              <ShoppingCart className="w-5 h-5" />
              Order History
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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Shop Closed Notification */}
        {shopClosed && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900">Shop Currently Closed</h3>
              <p className="text-sm text-red-800 mt-1">
                {closureReason || "We are currently closed and not accepting new orders. Please try again later."}
              </p>
            </div>
          </div>
        )}

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: "Upload" },
              { num: 2, label: "Configure" },
              { num: 3, label: "Payment" },
              { num: 4, label: "Confirm" },
            ].map((s) => (
              <div key={s.num} className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold mb-2 ${
                    step >= s.num
                      ? "bg-purple-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step > s.num ? <CheckCircle className="w-5 h-5" /> : s.num}
                </div>
                <span className="text-sm font-medium text-gray-900">{s.label}</span>
                {s.num < 4 && (
                  <div
                    className={`h-1 w-12 mt-4 ${
                      step > s.num ? "bg-purple-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Upload */}
        {step === 1 && (
          <div className={`bg-white rounded-lg shadow p-8 ${shopClosed ? "opacity-50 pointer-events-none" : ""}`}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Your Document</h2>

            {!uploadedFile ? (
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files[0];
                  if (file) {
                    validateAndSetFile(file);
                  }
                }}
                className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-purple-600 transition cursor-pointer"
              >
                <FileUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Drag and drop your file here
                </h3>
                <p className="text-gray-600 mb-6">
                  Supported formats: PDF, DOCX, JPG, PNG (Max 50MB)
                </p>
                <label className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 cursor-pointer inline-block transition">
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    accept=".pdf,.docx,.jpg,.png"
                    className="hidden"
                  />
                  Choose File
                </label>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Upload className="w-8 h-8 text-purple-600 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {uploadedFile.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                      <p className="text-sm text-green-600 font-medium mt-2">
                        ✓ File validated successfully
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleRemoveFile}
                    className="p-2 hover:bg-gray-200 rounded-lg transition"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 flex gap-4">
              <Link
                to="/orders"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </Link>
              <button
                onClick={() => setStep(2)}
                disabled={!uploadedFile}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-300 transition"
              >
                Next: Configure
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Configure */}
        {step === 2 && (
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Configure Your Order</h2>

            <div className="space-y-6">
              {/* Paper Size */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Paper Size
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {["A4", "A3", "Letter", "Legal"].map((size) => (
                    <button
                      key={size}
                      onClick={() => setConfig({ ...config, paperSize: size })}
                      className={`px-4 py-3 rounded-lg font-medium border-2 transition ${
                        config.paperSize === size
                          ? "border-purple-600 bg-purple-50 text-purple-700"
                          : "border-gray-200 text-gray-900 hover:border-purple-300"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Color Mode
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "black-white", label: "Black & White" },
                    { id: "color", label: "Color" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setConfig({ ...config, color: option.id })}
                      className={`px-4 py-3 rounded-lg font-medium border-2 transition ${
                        config.color === option.id
                          ? "border-purple-600 bg-purple-50 text-purple-700"
                          : "border-gray-200 text-gray-900 hover:border-purple-300"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sides */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Sides
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "single", label: "Single-sided" },
                    { id: "double", label: "Double-sided" },
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setConfig({ ...config, sides: option.id })}
                      className={`px-4 py-3 rounded-lg font-medium border-2 transition ${
                        config.sides === option.id
                          ? "border-purple-600 bg-purple-50 text-purple-700"
                          : "border-gray-200 text-gray-900 hover:border-purple-300"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Copies */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Number of Copies
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      setConfig({
                        ...config,
                        copies: Math.max(1, config.copies - 1),
                      })
                    }
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={config.copies}
                    onChange={(e) =>
                      setConfig({
                        ...config,
                        copies: Math.max(1, parseInt(e.target.value) || 1),
                      })
                    }
                    className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center font-semibold"
                  />
                  <button
                    onClick={() =>
                      setConfig({
                        ...config,
                        copies: config.copies + 1,
                      })
                    }
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Finishing */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Optional Finishing
                </label>
                <div className="space-y-2">
                  {[
                    { id: "none", label: "None", cost: 0 },
                    { id: "binding", label: "Binding", cost: 5 },
                    { id: "laminating", label: "Laminating", cost: 3 },
                  ].map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setConfig({ ...config, finishing: option.id })}
                      className={`w-full px-4 py-3 rounded-lg font-medium border-2 text-left transition ${
                        config.finishing === option.id
                          ? "border-purple-600 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300"
                      }`}
                    >
                      <div className="flex justify-between">
                        <span>{option.label}</span>
                        <span className="text-sm text-gray-600">
                          {option.cost > 0 ? `+RM${option.cost.toFixed(2)}` : "Included"}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Next: Review & Pay
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Method</h2>

            <div className="space-y-4 mb-8">
              {[
                { id: "card", label: "Credit/Debit Card" },
                { id: "ewallet", label: "E-Wallet (Touch 'n Go, Boost)" },
                { id: "qr", label: "QR Code Payment" },
                { id: "cash", label: "Cash at Pickup" },
              ].map((method) => (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`w-full px-4 py-4 rounded-lg font-medium border-2 text-left transition ${
                    paymentMethod === method.id
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-200 hover:border-purple-300"
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>

            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Paper Size: {config.paperSize}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Color Mode: {config.color === "black-white" ? "Black & White" : "Color"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Sides: {config.sides === "single" ? "Single" : "Double"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Copies: {config.copies}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Finishing: {config.finishing === "none" ? "None" : config.finishing}
                  </span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                <span className="font-semibold text-gray-900">Total Amount:</span>
                <span className="text-2xl font-bold text-purple-600">
                  RM{calculatePrice()}
                </span>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Confirm Order
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
            <p className="text-gray-600 mb-8">
              Your order has been placed successfully. You will receive a confirmation
              email shortly.
            </p>

            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">Order Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order ID:</span>
                  <span className="font-medium text-gray-900">#PRN{Math.floor(Math.random() * 10000)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-medium text-blue-600">Processing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Ready:</span>
                  <span className="font-medium text-gray-900">2-3 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-medium text-gray-900">RM{calculatePrice()}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Link
                to="/orders"
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                View All Orders
              </Link>
              <button
                onClick={() => {
                  setStep(1);
                  setUploadedFile(null);
                }}
                className="flex-1 py-3 bg-gray-200 text-gray-900 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Place Another Order
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
