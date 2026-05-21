import PageHeader from "@/components/ui/PageHeader";
import Image from "next/image";
import Link from "next/link";
import SubscribeCard from "./SubscribeCard";

export const metadata = { title: "Support Us — iPlus TV" };

const stats = [
  { value: "4,066+", label: "Days on Air" },
  { value: "130+", label: "Speakers" },
  { value: "260+", label: "Programs" },
  { value: "16,390+", label: "Videos" },
];

const sbiDetails = [
  { label: "Account Name", value: "ILM Foundation" },
  { label: "Account Number", value: "37628986177" },
  { label: "IFSC Code", value: "SBIN0001886" },
  { label: "Branch", value: "Kanakia Zillion LBS Marg, Kurla (W), Mumbai" },
];

const iciciDetails = [
  { label: "Account Name", value: "ILM Foundation" },
  { label: "Account Number", value: "001101212311" },
  { label: "IFSC Code", value: "ICIC0000011" },
  { label: "Branch", value: "S.V. Road, Andheri (W), Mumbai" },
];

function BankCard({ bankName, logo, details }: { bankName: string; logo: React.ReactNode; details: { label: string; value: string }[] }) {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden hover:border-[#E50914]/30 transition-colors">
      <div className="flex items-center gap-3 px-6 py-4 bg-[#1f1f1f] border-b border-[#2a2a2a]">
        {logo}
        <h3 className="text-white font-bold text-base">{bankName}</h3>
      </div>
      <div className="px-6 py-5 space-y-3">
        {details.map((row) => (
          <div key={row.label} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-0.5 sm:gap-4 pb-3 border-b border-[#2a2a2a] last:border-0 last:pb-0">
            <span className="text-gray-500 text-xs uppercase tracking-wider">{row.label}</span>
            <span className="text-white text-sm font-medium sm:text-right">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SupportPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Support iPlus TV" subtitle="Sadaqatul-Jaariya — Be part of an ongoing reward" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 space-y-14">

        {/* Hero */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a0000] via-[#1f1f1f] to-[#141414] border border-[#E50914]/20 p-8 sm:p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#E50914_0%,_transparent_60%)] opacity-[0.06] pointer-events-none" />
          <p className="text-[#E50914] text-xs font-bold uppercase tracking-[0.2em] mb-3">Sadaqatul-Jaariya</p>
          <h2 className="text-white text-3xl sm:text-4xl font-black leading-tight mb-4">
            Your Support Keeps the Knowledge Flowing
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed mb-4">
            All content on iPlus TV is free — no copyright, no restriction. Every video is an ongoing charity.
            When you support us, you earn reward for every viewer who benefits — even after you leave this world.
          </p>
          <p className="text-gray-500 text-sm italic mb-8">
            "When a person dies, their deeds come to an end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for them."
            <br /><span className="text-gray-600 not-italic">— Sahih Muslim</span>
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-black/30 rounded-xl px-4 py-5 border border-white/[0.05]">
                <p className="text-[#E50914] text-2xl sm:text-3xl font-black">{s.value}</p>
                <p className="text-gray-400 text-xs mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* UPI / Quick Pay */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-1 h-6 bg-[#E50914] rounded-full" />
            <h2 className="text-white text-xl font-bold">Quick Pay via UPI</h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">

            {/* Left: GPay + Paytm stacked */}
            <div className="flex flex-col gap-4 flex-1">
              {/* GPay */}
              <div className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-5 py-4 hover:border-[#E50914]/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none">
                      <path d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.9z" fill="#FFC107"/>
                      <path d="M6.3 14.7l6.6 4.8C14.7 16 19.1 12 24 12c3.1 0 5.8 1.1 7.9 3l5.7-5.7C34.1 6.5 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z" fill="#FF3D00"/>
                      <path d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.3 35.3 26.8 36 24 36c-5.2 0-9.7-3.3-11.3-8H6.3C9.7 39.5 16.3 44 24 44z" fill="#4CAF50"/>
                      <path d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.3 4.1-4.1 5.5l6.2 5.2C37 38.4 44 33 44 24c0-1.3-.1-2.7-.4-3.9z" fill="#1976D2"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Google Pay</p>
                    <p className="text-gray-500 text-xs">Scan or send to UPI</p>
                  </div>
                </div>
                <div className="bg-[#111] border border-[#2a2a2a] rounded-xl px-4 py-2.5 flex items-center justify-between">
                  <span className="text-white font-mono text-sm">9588888826@okicici</span>
                  <span className="text-gray-500 text-xs ml-2">UPI ID</span>
                </div>
              </div>

              {/* Paytm */}
              <div className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-5 py-4 hover:border-[#E50914]/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#002970] flex items-center justify-center shrink-0 text-white font-black text-xs">
                    Pay<span className="text-[#00B9F1]">tm</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Paytm</p>
                    <p className="text-gray-500 text-xs">Send money directly</p>
                  </div>
                </div>
                <div className="bg-[#111] border border-[#2a2a2a] rounded-xl px-4 py-2.5 flex items-center justify-between">
                  <span className="text-white font-mono text-sm">+91 9588888826</span>
                  <span className="text-gray-500 text-xs ml-2">Mobile</span>
                </div>
              </div>

              <SubscribeCard />
            </div>

            {/* Right: QR Code spanning full height */}
            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 hover:border-[#E50914]/30 transition-colors flex flex-col items-center justify-center gap-4 sm:w-80">
              <div className="text-center">
                <p className="text-white font-bold text-sm">Scan & Pay</p>
                <p className="text-gray-500 text-xs mt-0.5">GPay · PhonePe · Paytm</p>
              </div>
              <div className="bg-white rounded-2xl p-3 shadow-lg">
                <Image
                  src="/qr-phonepay.jpeg"
                  alt="PhonePe QR Code — iPlus TV"
                  width={220}
                  height={220}
                  className="rounded-lg block"
                />
              </div>
              <div className="text-center">
                <p className="text-gray-400 text-xs font-medium">iPlus TV</p>
                <p className="text-gray-600 text-xs">Q491893088</p>
              </div>
            </div>

          </div>
        </section>

        {/* Bank Transfer */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <span className="w-1 h-6 bg-[#E50914] rounded-full" />
            <h2 className="text-white text-xl font-bold">Bank Transfer (NEFT / IMPS / RTGS)</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <BankCard
              bankName="State Bank of India (SBI)"
              logo={
                <div className="w-9 h-9 rounded-lg bg-[#1a3c6e] flex items-center justify-center shrink-0">
                  <span className="text-white text-[10px] font-black leading-none text-center">SBI</span>
                </div>
              }
              details={sbiDetails}
            />
            <BankCard
              bankName="ICICI Bank"
              logo={
                <div className="w-9 h-9 rounded-lg bg-[#b04000] flex items-center justify-center shrink-0">
                  <span className="text-white text-[9px] font-black leading-none text-center">ICICI</span>
                </div>
              }
              details={iciciDetails}
            />
          </div>
        </section>

        {/* No Copyright Notice */}
        <section className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 sm:p-8 flex gap-5 items-start">
          <div className="w-12 h-12 rounded-xl bg-[#E50914]/10 border border-[#E50914]/20 flex items-center justify-center shrink-0">
            <svg className="w-6 h-6 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
          </div>
          <div>
            <h3 className="text-white font-bold text-base mb-2">No Copyright — Share Freely</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              All iPlus TV content is free to share, download, and distribute without any copyright restriction.
              Every view, every share, every benefit passed to another person becomes part of your Sadaqatul-Jaariya.
              We believe knowledge belongs to everyone — help us spread it further.
            </p>
          </div>
        </section>

        {/* Contact for receipt */}
        <p className="text-gray-600 text-xs text-center">
          For donation receipts or queries, contact{" "}
          <a href="mailto:info@iplustv.com" className="text-[#E50914] hover:underline">
            info@iplustv.com
          </a>{" "}
          or call{" "}
          <a href="tel:+919588888826" className="text-[#E50914] hover:underline">
            +91 9588888826
          </a>
        </p>

      </div>
    </div>
  );
}
