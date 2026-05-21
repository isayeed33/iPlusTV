"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

const PRESET_AMOUNTS = [100, 500, 1000, 2500, 5000, 10000];

const inputClass =
  "w-full bg-[#1c1c1c] border border-white/[0.08] text-gray-200 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-[#E50914]/60 focus:bg-[#212121] placeholder-gray-600 transition-all";
const labelClass =
  "block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1.5";

export default function SubscribeForm() {
  const searchParams = useSearchParams();
  const prefilledAmount = searchParams.get("amount") ?? "";

  const [amount, setAmount] = useState(
    PRESET_AMOUNTS.includes(Number(prefilledAmount)) ? prefilledAmount : ""
  );
  const [customAmount, setCustomAmount] = useState(
    prefilledAmount && !PRESET_AMOUNTS.includes(Number(prefilledAmount)) ? prefilledAmount : ""
  );
  const [paymentType, setPaymentType] = useState<"indian" | "international">("indian");
  const [anonymous, setAnonymous] = useState(false);
  const [onBehalf, setOnBehalf] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", comment: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  const finalAmount = customAmount || amount;

  const handlePreset = (val: number) => {
    setAmount(String(val));
    setCustomAmount("");
  };

  const handleCustom = (val: string) => {
    setCustomAmount(val);
    setAmount("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!finalAmount || Number(finalAmount) < 1) return;
    setStatus("loading");

    // Build a hidden form and submit it cross-origin to the live site backend.
    // This follows the same redirect chain to the payment gateway.
    const f = document.createElement("form");
    f.method = "POST";
    f.action = "https://www.iplustv.com/plans/apply";
    f.target = "_self";

    const fields: Record<string, string> = {
      amount: finalAmount,
      name: anonymous ? "Anonymous" : form.name,
      email: form.email,
      phone: form.phone,
      city: form.city,
      comment: form.comment,
      payment_type: paymentType,
      anonymous: anonymous ? "1" : "0",
      on_behalf: onBehalf ? "1" : "0",
    };

    Object.entries(fields).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      f.appendChild(input);
    });

    document.body.appendChild(f);
    f.submit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-7">

      {/* Amount */}
      <div>
        <label className={labelClass}>Donation Amount (₹)</label>
        <div className="flex flex-wrap gap-2 mb-3">
          {PRESET_AMOUNTS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => handlePreset(val)}
              className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
                amount === String(val) && !customAmount
                  ? "bg-[#E50914] border-[#E50914] text-white"
                  : "bg-[#1c1c1c] border-white/[0.08] text-gray-400 hover:border-[#E50914]/40 hover:text-white"
              }`}
            >
              ₹{val.toLocaleString("en-IN")}
            </button>
          ))}
        </div>
        <input
          type="number"
          min="1"
          value={customAmount}
          onChange={(e) => handleCustom(e.target.value)}
          placeholder="Or enter a custom amount…"
          style={{ MozAppearance: "textfield" } as React.CSSProperties}
          className={`${inputClass} [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
        />
        {finalAmount && (
          <p className="text-[#E50914] text-xs mt-2 font-medium">
            Donating ₹{Number(finalAmount).toLocaleString("en-IN")}
          </p>
        )}
      </div>

      {/* Name */}
      <div>
        <label className={labelClass}>Your Name</label>
        <input
          type="text"
          required={!anonymous}
          disabled={anonymous}
          value={anonymous ? "" : form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder={anonymous ? "Kept anonymous" : "Your full name"}
          className={`${inputClass} ${anonymous ? "opacity-40 cursor-not-allowed" : ""}`}
        />
        <label className="flex items-center gap-2 mt-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
            className="w-4 h-4 accent-[#E50914] rounded"
          />
          <span className="text-gray-500 text-xs group-hover:text-gray-300 transition-colors">
            I want my donation to remain anonymous
          </span>
        </label>
      </div>

      {/* Email */}
      <div>
        <label className={labelClass}>Email Address</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@example.com"
          className={inputClass}
        />
        <label className="flex items-center gap-2 mt-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={onBehalf}
            onChange={(e) => setOnBehalf(e.target.checked)}
            className="w-4 h-4 accent-[#E50914] rounded"
          />
          <span className="text-gray-500 text-xs group-hover:text-gray-300 transition-colors">
            Donating on behalf of someone else
          </span>
        </label>
      </div>

      {/* Phone + City */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Phone Number</label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 9XXXXXXXXX"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>City</label>
          <input
            type="text"
            required
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="Your city"
            className={inputClass}
          />
        </div>
      </div>

      {/* Comment */}
      <div>
        <label className={labelClass}>Message / Dua Request <span className="normal-case text-gray-600">(optional)</span></label>
        <textarea
          rows={3}
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          placeholder="Leave a message or dua request…"
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Payment Type */}
      <div>
        <label className={labelClass}>Payment Method</label>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            {
              key: "indian" as const,
              title: "Indian",
              desc: "Credit/Debit cards, Net banking, Wallets, Cheque",
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 512 512" fill="currentColor">
                  <path d="M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm0 48c110.532 0 200 89.451 200 200 0 110.532-89.451 200-200 200-110.532 0-200-89.451-200-200 0-110.532 89.451-200 200-200"/>
                  <text x="256" y="310" textAnchor="middle" fontSize="200" fontWeight="bold" fill="currentColor">₹</text>
                </svg>
              ),
            },
            {
              key: "international" as const,
              title: "International",
              desc: "Cards only (Visa, Mastercard, AmEx)",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                </svg>
              ),
            },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setPaymentType(opt.key)}
              className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all ${
                paymentType === opt.key
                  ? "bg-[#E50914]/10 border-[#E50914]/50 text-white"
                  : "bg-[#1c1c1c] border-white/[0.08] text-gray-400 hover:border-white/20"
              }`}
            >
              <span className={paymentType === opt.key ? "text-[#E50914]" : "text-gray-600"}>
                {opt.icon}
              </span>
              <div>
                <p className="font-semibold text-sm">{opt.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{opt.desc}</p>
              </div>
              <span className={`ml-auto mt-0.5 w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                paymentType === opt.key ? "border-[#E50914]" : "border-gray-600"
              }`}>
                {paymentType === opt.key && (
                  <span className="w-2 h-2 rounded-full bg-[#E50914]" />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading" || !finalAmount}
        className="w-full py-4 bg-[#E50914] text-white font-bold rounded-xl hover:bg-[#f40612] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm tracking-widest uppercase"
      >
        {status === "loading" ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Redirecting to payment…
          </span>
        ) : (
          `Continue${finalAmount ? ` — ₹${Number(finalAmount).toLocaleString("en-IN")}` : ""}`
        )}
      </button>

      <p className="text-gray-600 text-xs text-center">
        You will be redirected to a secure payment page. All donations are Sadaqatul-Jaariya.
      </p>
    </form>
  );
}
