"use client";

import { useState } from "react";
import { Mic, CheckCircle2, ArrowRight, Loader2 } from "lucide-react";

const GUEST_ROLES = [
  "Olympiad Contestant / Medalist",
  "School / College Student",
  "University Scholar / Researcher",
  "Teacher / Educator",
  "Software Engineer / Technologist",
  "STEM Enthusiast / Other",
];

export function PodcastGuestForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "",
    topic: "",
    profileUrl: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Prepared for future Google Form / backend webhook connection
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
          Proposal Received!
        </h3>
        <p className="mt-3 text-base text-slate-600 max-w-md mx-auto leading-relaxed">
          Thanks for reaching out, {formData.fullName || "friend"}! Our production team reviews guest pitches weekly. If your topic aligns with an upcoming episode, we will email you to schedule a prep call.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                fullName: "",
                email: "",
                role: "",
                topic: "",
                profileUrl: "",
              });
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200 transition-colors"
          >
            Submit Another Topic
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto rounded-3xl border border-slate-200 bg-white p-7 sm:p-12 shadow-xl shadow-slate-900/5">
      <div className="text-center mb-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-[#163c34] border border-emerald-200">
          <Mic className="h-6 w-6" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Join Us as a Guest
        </h3>
        <p className="mt-2 text-sm sm:text-base text-slate-600">
          Have an interesting perspective on thinking, problem-solving, or academic curiosities? Pitch your topic below.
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
              htmlFor="guestName"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="guestName"
              type="text"
              required
              placeholder="Your name"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            />
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="guestEmail"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              id="guestEmail"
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
          {/* Role / Background */}
          <div>
            <label
              htmlFor="guestRole"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              Your Background <span className="text-rose-500">*</span>
            </label>
            <select
              id="guestRole"
              required
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            >
              <option value="" disabled>
                Select what best describes you
              </option>
              {GUEST_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Social or Work Link */}
          <div>
            <label
              htmlFor="profileUrl"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
            >
              LinkedIn / Portfolio / Work Link
            </label>
            <input
              id="profileUrl"
              type="url"
              placeholder="https://..."
              value={formData.profileUrl}
              onChange={(e) =>
                setFormData({ ...formData, profileUrl: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-[#163c34] focus:outline-none focus:ring-2 focus:ring-[#163c34]/20 transition-all"
            />
          </div>
        </div>

        {/* Proposed Topic */}
        <div>
          <label
            htmlFor="guestTopic"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2"
          >
            What would you like to discuss on the show? <span className="text-rose-500">*</span>
          </label>
          <textarea
            id="guestTopic"
            required
            rows={3}
            placeholder="Tell us about the idea, research, Olympiad experience, or teaching philosophy you would love to share with listeners."
            value={formData.topic}
            onChange={(e) =>
              setFormData({ ...formData, topic: e.target.value })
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
                <span>Sending proposal...</span>
              </>
            ) : (
              <>
                <span>Submit Guest Proposal</span>
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
          <p className="mt-3 text-center text-xs text-slate-400">
            We record both in-person and remotely. We welcome anyone with authentic ideas to share.
          </p>
        </div>
      </form>
    </div>
  );
}
