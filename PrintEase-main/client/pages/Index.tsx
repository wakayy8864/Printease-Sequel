import { Link } from "react-router-dom";
import { FileUp, Zap, Truck, Lock, ArrowRight, FileText, Printer } from "lucide-react";
import SocialHub from "@/components/SocialHub";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Printease</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-purple-50 to-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Professional Printing,
            <span className="text-purple-600"> Made Simple</span>
          </h1>
          <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
            Upload your documents, configure your preferences, and just wait for your
            order. We'll have it ready in a short period of time.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold text-lg transition shadow-lg hover:shadow-xl"
          >
            Start Ordering Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Printease?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience hassle-free printing with our comprehensive feature set
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 bg-white rounded-xl border border-gray-200 hover:border-purple-600 hover:shadow-xl hover:shadow-purple-100 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileUp className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Easy Upload</h3>
              <p className="text-gray-600">
                Upload PDF, DOCX, JPG and more. Instant validation and preview of your
                documents.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-white rounded-xl border border-gray-200 hover:border-purple-600 hover:shadow-xl hover:shadow-purple-100 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quick Setup</h3>
              <p className="text-gray-600">
                Configure paper size, color preferences, copies, binding, and more in
                seconds.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-white rounded-xl border border-gray-200 hover:border-purple-600 hover:shadow-xl hover:shadow-purple-100 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast Pickup</h3>
              <p className="text-gray-600">
                Track your order in real-time and collect your prints within hours of
                ordering.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 bg-white rounded-xl border border-gray-200 hover:border-purple-600 hover:shadow-xl hover:shadow-purple-100 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Secure Payment</h3>
              <p className="text-gray-600">
                Multiple payment options: e-wallet, QR code, or cash at pickup. Secure
                transactions.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 bg-white rounded-xl border border-gray-200 hover:border-purple-600 hover:shadow-xl hover:shadow-purple-100 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">File Support</h3>
              <p className="text-gray-600">
                Support for PDF, DOCX, JPG, PNG and more. Auto-validation and quality
                checks.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 bg-white rounded-xl border border-gray-200 hover:border-purple-600 hover:shadow-xl hover:shadow-purple-100 transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Printer className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Professional Quality</h3>
              <p className="text-gray-600">
                Premium printing equipment and materials ensure professional-grade
                results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started in just 4 simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-bold text-2xl">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Sign Up</h3>
              <p className="text-gray-600 text-sm">Create your account in seconds</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-bold text-2xl">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload</h3>
              <p className="text-gray-600 text-sm">Upload your document files</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-bold text-2xl">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Configure</h3>
              <p className="text-gray-600 text-sm">Set your printing preferences</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-white font-bold text-2xl">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pickup</h3>
              <p className="text-gray-600 text-sm">Collect your prints at our store</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-purple-100 mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Printease for their printing needs.
          </p>
          <Link
            to="/order"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-gray-100 font-semibold text-lg transition shadow-xl hover:shadow-2xl"
          >
            Print Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Social Computing Elements: reviews, feedback, social links, share, contact */}
      <SocialHub />

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Printease</span>
          </div>
          <p className="mb-4">Professional printing service, simplified.</p>
          <p className="text-gray-500 text-sm">
            © 2024 Printease. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
