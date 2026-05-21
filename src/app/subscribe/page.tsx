import { Metadata } from "next";
import { Suspense } from "react";
import SubscribeForm from "./SubscribeForm";

export const metadata: Metadata = {
  title: "Donate — iPlus TV",
  description: "Support iPlus TV and earn Sadaqatul-Jaariya. Your donation keeps Islamic knowledge flowing to millions of families.",
};

export default function SubscribePage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10">
        <div className="grid lg:grid-cols-[1fr_420px] gap-10 items-start">

          {/* Form */}
          <div>
            <div className="mb-8">
              <p className="text-[#E50914] text-xs font-bold uppercase tracking-[0.2em] mb-2">Sadaqatul-Jaariya</p>
              <h1 className="text-white text-3xl sm:text-4xl font-black leading-tight mb-3">
                Help iPlus TV Spread the<br className="hidden sm:block" /> Message of Peace
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed max-w-lg">
                Every rupee you donate enables iPlus TV to keep broadcasting Islamic knowledge 24/7.
                All content is free — no copyright. Every view becomes your ongoing reward.
              </p>
            </div>
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 sm:p-8">
              <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-[#1f1f1f]" />}>
                <SubscribeForm />
              </Suspense>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5 lg:sticky lg:top-[110px]">

            {/* Why donate */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6">
              <h3 className="text-white font-bold text-base mb-4">Why Donate?</h3>
              <ul className="space-y-3">
                {[
                  { icon: "📡", text: "Keep iPlus TV live 24/7 on satellite & online" },
                  { icon: "🎬", text: "Fund high-quality Islamic program production" },
                  { icon: "📱", text: "Maintain free apps for iOS & Android" },
                  { icon: "🌍", text: "Reach millions of Muslim families across India" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="text-lg shrink-0">{item.icon}</span>
                    <span className="text-gray-400 text-sm leading-relaxed">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hadith */}
            <div className="bg-gradient-to-br from-[#1a0000] to-[#1a1a1a] border border-[#E50914]/20 rounded-2xl p-6">
              <p className="text-gray-300 text-sm italic leading-relaxed mb-3">
                "When a person dies, their deeds come to an end except for three: ongoing charity,
                beneficial knowledge, or a righteous child who prays for them."
              </p>
              <p className="text-gray-600 text-xs">— Sahih Muslim</p>
            </div>

            {/* No copyright */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-5 flex gap-3 items-start">
              <div className="w-8 h-8 rounded-lg bg-[#E50914]/10 flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <div>
                <p className="text-white text-sm font-semibold mb-1">No Copyright</p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  All iPlus TV content is free to share. Every share multiplies your reward.
                </p>
              </div>
            </div>

            {/* Contact */}
            <p className="text-gray-600 text-xs text-center px-2">
              Questions?{" "}
              <a href="mailto:info@iplustv.com" className="text-[#E50914] hover:underline">
                info@iplustv.com
              </a>{" "}
              ·{" "}
              <a href="tel:+919588888826" className="text-[#E50914] hover:underline">
                +91 9588888826
              </a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
