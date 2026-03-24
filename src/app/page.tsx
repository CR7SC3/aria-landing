"use client";

import { useState } from "react";

const features = [
  {
    icon: "📬",
    title: "Daily morning briefing",
    description:
      "Every day at 8am, Aria texts you what's due, what's coming up, and your load score for the week.",
  },
  {
    icon: "⚡",
    title: "Deadline alerts in real time",
    description:
      "When a Canvas deadline changes or a professor emails about an exam, you know within 15 minutes.",
  },
  {
    icon: "📖",
    title: "Study gap analysis",
    description:
      "5 days before an exam, Aria cross-references your syllabus against what you've covered and tells you exactly what to review.",
  },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [year, setYear] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, graduation_year: year || null }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Something went wrong");

      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24">
      <div className="w-full max-w-xl flex flex-col items-center text-center gap-6">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 text-sm text-gray-500 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#208AEF] inline-block" />
          Yale beta — limited spots
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight text-gray-950 leading-[1.1]">
          Your academic life,{" "}
          <span className="text-[#208AEF]">handled.</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-gray-500 max-w-md leading-relaxed">
          Aria connects your Canvas, Google Calendar, and Gmail — then sends you
          daily briefings and deadline alerts over SMS. No new app. Just a text.
        </p>

        {/* Form */}
        {status === "success" ? (
          <div className="w-full flex flex-col items-center gap-2 py-4">
            <div className="w-10 h-10 rounded-full bg-[#208AEF]/10 flex items-center justify-center text-[#208AEF] text-xl">
              ✓
            </div>
            <p className="text-gray-900 font-medium text-lg">You&apos;re on the list.</p>
            <p className="text-gray-500 text-sm">We&apos;ll text you when your spot is ready.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col gap-3 mt-2"
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 placeholder:text-gray-400 text-base focus:outline-none focus:ring-2 focus:ring-[#208AEF]/30 focus:border-[#208AEF] transition"
            />
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-base focus:outline-none focus:ring-2 focus:ring-[#208AEF]/30 focus:border-[#208AEF] transition bg-white appearance-none cursor-pointer"
            >
              <option value="">Graduating year (optional)</option>
              <option value="2025">Class of 2025</option>
              <option value="2026">Class of 2026</option>
              <option value="2027">Class of 2027</option>
              <option value="2028">Class of 2028</option>
            </select>
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-3 px-6 bg-[#208AEF] hover:bg-[#1a7ad4] text-white font-semibold rounded-xl text-base transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Joining..." : "Get early access"}
            </button>
            {status === "error" && (
              <p className="text-red-500 text-sm text-center">{errorMsg}</p>
            )}
          </form>
        )}

        {/* Divider */}
        <div className="w-full border-t border-gray-100 my-2" />

        {/* Features */}
        <div className="w-full flex flex-col gap-4 text-left">
          {features.map((f) => (
            <div key={f.title} className="flex gap-4 items-start">
              <span className="text-2xl mt-0.5">{f.icon}</span>
              <div>
                <p className="text-gray-900 font-medium text-sm">{f.title}</p>
                <p className="text-gray-500 text-sm leading-relaxed mt-0.5">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-xs text-gray-400 mt-4">
          Built for Yale students. Launching Spring 2026.
        </p>
      </div>
    </main>
  );
}
