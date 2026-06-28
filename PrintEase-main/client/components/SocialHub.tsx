import { useState } from "react";
import {
  Star,
  Facebook,
  Instagram,
  MessageCircle,
  Share2,
  Check,
  Send,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

interface Review {
  name: string;
  initials: string;
  rating: number;
  date: string;
  comment: string;
}

const reviews: Review[] = [
  {
    name: "Aisyah R.",
    initials: "AR",
    rating: 5,
    date: "2 days ago",
    comment:
      "Super fast turnaround, my binder was ready in 2 hours and looked amazing.",
  },
  {
    name: "Hafiz T.",
    initials: "HT",
    rating: 5,
    date: "1 week ago",
    comment:
      "Loved being able to track my order status in real time. Will definitely come back.",
  },
  {
    name: "Mei Ling C.",
    initials: "MC",
    rating: 4,
    date: "2 weeks ago",
    comment:
      "Great print quality on photo paper. Pickup queue was a little long on a Friday.",
  },
  {
    name: "Ravi K.",
    initials: "RK",
    rating: 5,
    date: "3 days ago",
    comment:
      "Best printing service in town! The color accuracy is incredible and staff is very helpful.",
  },
];

type Tab = "reviews" | "feedback" | "contact" | "about";

export default function SocialHub() {
  const [tab, setTab] = useState<Tab>("reviews");

  // Customer reviews
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Feedback submission
  const [feedback, setFeedback] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // Contact and inquiry form
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Share service feature
  const [copied, setCopied] = useState(false);

  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  const handleShare = async () => {
    const shareData = {
      title: "Printease",
      text: "Check out Printease — professional printing made simple.",
      url: typeof window !== "undefined" ? window.location.href : "",
    };

    if (typeof navigator !== "undefined" && (navigator as any).share) {
      try {
        await (navigator as any).share(shareData);
        return;
      } catch {
        // user cancelled or unsupported, fall through to copy
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable, fail silently
    }
  };

  const handleSubmitReview = () => {
    if (rating === 0 || !reviewComment.trim()) return;
    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewSubmitted(false);
      setRating(0);
      setReviewComment("");
    }, 2500);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setFeedbackSubmitted(true);
    setFeedback("");
    setTimeout(() => setFeedbackSubmitted(false), 2500);
  };

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.name || !contact.email || !contact.message) return;
    setContactSubmitted(true);
    setContact({ name: "", email: "", message: "" });
    setTimeout(() => setContactSubmitted(false), 2500);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1 bg-purple-600 text-white text-sm font-semibold rounded-full mb-4">
            Stay Connected
          </span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Reviews, Feedback &amp; Support
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Rate your experience, send us suggestions, follow us on social
            media, or reach out directly — all in one place.
          </p>
        </div>

        {/* Social media integration + share service feature */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a
            href="https://wa.me/60123456789"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-green-400 hover:shadow-md transition text-gray-700 font-medium text-sm"
          >
            <MessageCircle className="w-4 h-4 text-green-600" />
            WhatsApp
          </a>
          <a
            href="https://facebook.com/printease"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:shadow-md transition text-gray-700 font-medium text-sm"
          >
            <Facebook className="w-4 h-4 text-blue-600" />
            Facebook
          </a>
          <a
            href="https://instagram.com/printease"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-pink-400 hover:shadow-md transition text-gray-700 font-medium text-sm"
          >
            <Instagram className="w-4 h-4 text-pink-600" />
            Instagram
          </a>
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium text-sm"
          >
            {copied ? (
              <Check className="w-4 h-4" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
            {copied ? "Link copied!" : "Share this service"}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            {[
              { id: "reviews" as Tab, label: `Reviews (${avgRating}★)` },
              { id: "feedback" as Tab, label: "Feedback" },
              { id: "about" as Tab, label: "About Us" },
              { id: "contact" as Tab, label: "Contact us" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 py-4 text-sm font-semibold transition border-b-2 ${
                  tab === t.id
                    ? "border-purple-600 text-purple-600 bg-purple-50"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-8">
            {/* Customer reviews */}
            {tab === "reviews" && (
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    What customers say
                  </h3>
                  <div className="space-y-5">
                    {reviews.map((r) => (
                      <div key={r.name} className="flex gap-3 p-4 rounded-lg bg-purple-50 border border-purple-200">
                        <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-semibold flex items-center justify-center flex-shrink-0">
                          {r.initials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-purple-700 text-sm">
                              {r.name}
                            </span>
                            <span className="text-xs text-gray-400">
                              {r.date}
                            </span>
                          </div>
                          <div className="flex gap-0.5 my-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i <= r.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-sm text-gray-600">{r.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
                  {reviewSubmitted ? (
                    <div className="flex flex-col items-center justify-center text-center py-8">
                      <Check className="w-10 h-10 text-green-600 mb-3" />
                      <p className="font-semibold text-gray-900">
                        Thanks for your review!
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Your feedback helps us improve.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">
                          Rate your experience
                        </p>
                        <p className="text-sm text-gray-600 mb-3">
                          Tap a star to rate
                        </p>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setRating(i)}
                              onMouseEnter={() => setHoverRating(i)}
                              onMouseLeave={() => setHoverRating(0)}
                              aria-label={`Rate ${i} star${i > 1 ? "s" : ""}`}
                            >
                              <Star
                                className={`w-8 h-8 transition ${
                                  i <= (hoverRating || rating)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                          Your review
                        </label>
                        <textarea
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Share your experience with our printing service..."
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleSubmitReview}
                        disabled={rating === 0 || !reviewComment.trim()}
                        className="w-full px-6 py-2 bg-purple-600 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-purple-700 transition flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Submit review
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Feedback submission */}
            {tab === "feedback" && (
              <div className="max-w-lg mx-auto">
                {feedbackSubmitted ? (
                  <div className="text-center py-8">
                    <Check className="w-10 h-10 text-green-600 mx-auto mb-3" />
                    <p className="font-semibold text-gray-900">
                      Feedback received
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      Thanks for helping us improve Printease.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitFeedback}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Have a suggestion?
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Tell us what would make your printing experience
                      better.
                    </p>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      rows={4}
                      placeholder="E.g. it would be great to schedule a pickup time..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none mb-4"
                      required
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
                    >
                      <Send className="w-4 h-4" />
                      Send feedback
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* Contact and inquiry form */}
            {tab === "contact" && (
              <div className="grid md:grid-cols-2 gap-10">
                <div>
                  {contactSubmitted ? (
                    <div className="text-center py-8">
                      <Check className="w-10 h-10 text-green-600 mx-auto mb-3" />
                      <p className="font-semibold text-gray-900">
                        Message sent
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        We'll get back to you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitContact} className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        Get in touch
                      </h3>
                      <input
                        value={contact.name}
                        onChange={(e) =>
                          setContact({ ...contact, name: e.target.value })
                        }
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                        required
                      />
                      <input
                        value={contact.email}
                        onChange={(e) =>
                          setContact({ ...contact, email: e.target.value })
                        }
                        type="email"
                        placeholder="Your email"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                        required
                      />
                      <textarea
                        value={contact.message}
                        onChange={(e) =>
                          setContact({ ...contact, message: e.target.value })
                        }
                        rows={3}
                        placeholder="How can we help?"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
                        required
                      />
                      <button
                        type="submit"
                        className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition"
                      >
                        Send inquiry
                      </button>
                    </form>
                  )}
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 space-y-4">
                  <h4 className="font-semibold text-gray-900">
                    Visit our store
                  </h4>
                  <div className="flex items-start gap-3 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-purple-600 mt-0.5" />
                    <span>Lot 12, Jalan Teknologi, Shah Alam, Selangor</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Phone className="w-4 h-4 text-purple-600" />
                    <span>+60 12-345 6789</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Mail className="w-4 h-4 text-purple-600" />
                    <span>hello@printease.my</span>
                  </div>
                  <p className="text-xs text-gray-500 pt-2 border-t border-gray-200">
                    Mon–Sat, 9am–9pm. Closed public holidays.
                  </p>
                </div>
              </div>
            )}

            {/* About Us */}
            {tab === "about" && (
              <div className="max-w-3xl mx-auto">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      About Printease
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      Printease is Malaysia's premier online printing service dedicated to making professional printing accessible to everyone. We believe that quality printing shouldn't be complicated or expensive.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Since our founding, we've helped thousands of customers bring their documents and designs to life with professional-grade prints. From students to businesses, we're committed to delivering excellence every time.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">
                      Our Mission
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      To revolutionize the printing industry by providing fast, affordable, and high-quality printing services with unmatched customer support. We aim to make professional printing as simple as uploading a file.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">
                      Why Choose Us?
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</div>
                        <span className="text-gray-700">Fast turnaround times — most orders ready in 2-4 hours</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</div>
                        <span className="text-gray-700">Premium quality materials and professional equipment</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</div>
                        <span className="text-gray-700">Competitive pricing with multiple payment options</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</div>
                        <span className="text-gray-700">Excellent customer service with real-time order tracking</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-purple-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</div>
                        <span className="text-gray-700">Convenient pickup location in Shah Alam</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Get to Know Our Team
                    </h4>
                    <p className="text-gray-700 mb-4">
                      Our dedicated team of printing professionals is passionate about delivering exceptional results. With years of experience in the printing industry, we're committed to ensuring every order meets our high standards.
                    </p>
                    <p className="text-gray-700">
                      Whether you have questions about your order or need advice on printing options, our friendly team is here to help. Reach out to us anytime!
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
