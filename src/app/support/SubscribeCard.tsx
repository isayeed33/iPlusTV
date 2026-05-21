"use client";

import { useState } from "react";
import Link from "next/link";

export default function SubscribeCard() {
  const [amount, setAmount] = useState("");

  return (
    <div className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-5 py-4 hover:border-[#E50914]/30 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-xl bg-[#E50914] flex items-center justify-center shrink-0">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </div>
        <div>
          <p className="text-white font-bold text-sm">Subscribe</p>
          <p className="text-gray-500 text-xs">Monthly support</p>
        </div>
      </div>

      <div className="flex gap-2 mb-2">
        {/* Currency label */}
        <div className="bg-[#111] border border-[#2a2a2a] rounded-xl px-3 py-2.5 flex items-center shrink-0">
          <span className="text-gray-400 text-sm font-medium">₹</span>
        </div>

        {/* Amount input — spinners hidden via inline style */}
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          style={{ MozAppearance: "textfield" } as React.CSSProperties}
          className="flex-1 bg-[#111] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#E50914]/50 min-w-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />

        {/* Subscribe button — enabled only when amount is filled */}
        <Link
          href={amount ? `/subscribe?amount=${amount}` : "#"}
          onClick={(e) => { if (!amount) e.preventDefault(); }}
          aria-disabled={!amount}
          className={`shrink-0 px-4 py-2.5 text-white text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            amount
              ? "bg-[#E50914] hover:bg-[#f40612] cursor-pointer"
              : "bg-[#3a1010] text-[#7a3030] cursor-not-allowed pointer-events-none"
          }`}
        >
          Subscribe Now
        </Link>
      </div>

      <p className="text-gray-600 text-xs">Payment options: Online, Cheque pickups</p>
    </div>
  );
}
