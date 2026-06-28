import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Printer, ArrowLeft } from "lucide-react";

type AuthMode = "login" | "register";

export default function Auth() {
  const location = useLocation();
  const initialMode: AuthMode = location.pathname === "/register" ? "register" : "login";
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isStaff, setIsStaff] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes, just navigate to dashboard
    // In production, this would authenticate with the backend
    if (mode === "register") {
      localStorage.setItem("userRole", "customer");
      localStorage.setItem("userName", name);
      navigate("/order");
    } else {
      // Check if user toggled staff or email contains staff/admin
      if (isStaff || email.includes("staff") || email.includes("admin")) {
        localStorage.setItem("userRole", "staff");
        navigate("/staff");
      } else {
        localStorage.setItem("userRole", "customer");
        navigate("/order");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex">
      {/* Back Button */}
      <Link
        to="/"
        className="absolute top-4 left-4 lg:hidden flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </Link>

      {/* Left Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-purple-600 text-white flex-col justify-between p-12">
        <div className="flex items-center justify-between w-full">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <Printer className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-2xl font-bold">Printease</span>
          </Link>
          <Link to="/" className="hidden lg:flex items-center gap-2 text-white hover:text-purple-100 font-medium">
            <ArrowLeft className="w-5 h-5" />
            Back
          </Link>
        </div>
        <div>
          <h2 className="text-4xl font-bold mb-6">Professional Printing Made Simple</h2>
          <p className="text-lg text-purple-100 mb-8">
            Upload, configure, and collect your prints in hours. Trusted by thousands.
          </p>
          <ul className="space-y-4 text-purple-100">
            <li className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-400 rounded-full flex items-center justify-center">
                <span className="text-sm">✓</span>
              </div>
              Fast and reliable service
            </li>
            <li className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-400 rounded-full flex items-center justify-center">
                <span className="text-sm">✓</span>
              </div>
              Multiple payment options
            </li>
            <li className="flex items-center gap-3">
              <div className="w-6 h-6 bg-purple-400 rounded-full flex items-center justify-center">
                <span className="text-sm">✓</span>
              </div>
              Real-time order tracking
            </li>
          </ul>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link to="/" className="flex lg:hidden items-center gap-2 mb-8 justify-center">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Printease</span>
          </Link>

          {/* Form Card */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-gray-600 mb-8">
              {mode === "login"
                ? "Sign in to your account to continue"
                : "Start ordering professional prints today"}
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === "register" && (
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {mode === "login" && (
                <div className="flex justify-end">
                  <button type="button" className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                    Forgot password?
                  </button>
                </div>
              )}

              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => setIsStaff(!isStaff)}
                  className={`px-4 py-2.5 rounded-lg font-semibold transition mt-3 ${
                    isStaff
                      ? "bg-purple-600 text-white hover:bg-purple-700"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {isStaff ? "Staff ✓" : "Staff"}
                </button>
              )}

              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition mt-6"
              >
                {mode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-center text-gray-600">
                {mode === "login" ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => setMode(mode === "login" ? "register" : "login")}
                  className="text-purple-600 hover:text-purple-700 font-semibold"
                >
                  {mode === "login" ? "Sign up" : "Sign in"}
                </button>
              </p>
            </div>

            {/* Demo Info */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-800">
              <p className="font-medium mb-2">Demo Info:</p>
              <p>• Use any email to sign up</p>
              <p>• Email containing "staff" logs in as admin</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
