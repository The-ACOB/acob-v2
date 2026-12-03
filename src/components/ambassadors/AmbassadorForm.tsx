"use client";

import { useState } from "react";
import { Send, CheckCircle2, Sparkles, Loader2, ArrowRight } from "lucide-react";

const GRADES = [
  "Class 8",
  "Class 9",
  "Class 10",
  "SSC Candidate",
  "HSC 1st Year",
  "HSC 2nd Year",
  "A-Levels (AS / A2)",
  "O-Levels",
  "Undergraduate / University",
  "Other",
];

const DISTRICTS = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Rangpur",
  "Mymensingh",
  "Cumilla",
  "Gazipur",
  "Narayanganj",
  "Bogura",
  "Cox's Bazar",
  "Dinajpur",
  "Jessore",
  "Kushtia",
  "Noakhali",
  "Pabna",
  "Tangail",
  "Other District",
];

export function AmbassadorForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    grade: "",
    district: "",
    motivation: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Prepared for future Google Form / webhook endpoint connection
      await new Promise((resolve) => setTimeout(resolve, 800));
      setIsSubmitted(true);
    } catch {
      setError("Something went wrong while submitting. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-2xl mx-auto rounded-3xl border border-emerald-200 bg-white p-8 sm:p-12 text-center shadow-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Application Received!
        </h3>
        <p className="mt-3 text-base text-slate-600 max-w-md mx-auto leading-relaxed">
          Thanks for applying, {formData.fullName || "friend"}! Our team will review your application and reach out to your WhatsApp at{" "}
          <span className="font-semibold text-slate-900">{formData.phone}</span> very soon.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                fullName: "",
                email: "",
                phone: "",
                institution: "",
                grade: "",
                district: "",
                motivation: "",
              });
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto rounded-3xl border border-slate-200 bg-white p-7 sm:p-12 shadow-xl shadow-slate-900/5">
      <div className="text-center mb-8">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Register as an Ambassador
        </h3>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Takes about 2 minutes. Fill in your basic details below and we will contact you on WhatsApp.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              required
              placeholder="e.g. Tanvir Ahmed"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Phone / WhatsApp */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              WhatsApp Number <span className="text-rose-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              required
              placeholder="017XXXXXXXX"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            />
          </div>

          {/* District */}
          <div>
            <label
              htmlFor="district"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              District / City <span className="text-rose-500">*</span>
            </label>
            <select
              id="district"
              required
              value={formData.district}
              onChange={(e) =>
                setFormData({ ...formData, district: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            >
              <option value="" disabled>
                Select your district
              </option>
              {DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Institution */}
          <div>
            <label
              htmlFor="institution"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              School / College / University <span className="text-rose-500">*</span>
            </label>
            <input
              id="institution"
              type="text"
              required
              placeholder="e.g. Notre Dame College"
              value={formData.institution}
              onChange={(e) =>
                setFormData({ ...formData, institution: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            />
          </div>

          {/* Class / Grade */}
          <div>
            <label
              htmlFor="grade"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              Current Class / Grade <span className="text-rose-500">*</span>
            </label>
            <select
              id="grade"
              required
              value={formData.grade}
              onChange={(e) =>
                setFormData({ ...formData, grade: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            >
              <option value="" disabled>
                Select your class / level
              </option>
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Motivation */}
        <div>
          <label
            htmlFor="motivation"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
          >
            Why would you like to represent ACOB at your campus? <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="motivation"
            required
            rows={3}
            placeholder="Tell us a little bit about yourself and how you plan to share the Olympiad with your classmates or school."
            value={formData.motivation}
            onChange={(e) =>
              setFormData({ ...formData, motivation: e.target.value })
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all resize-y"
          />
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-[#163c34] hover:bg-[#1e5145] text-white py-4 px-6 font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Submitting details...</span>
              </>
            ) : (
              <>
                <span>Submit Ambassador Application</span>
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
          <p className="mt-3 text-center text-xs text-slate-400">
            We will never spam you. Your contact information is only used for ACOB Ambassador coordination.
          </p>
        </div>
      </form>
    </div>
  );
}
