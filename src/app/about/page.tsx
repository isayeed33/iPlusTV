import PageHeader from "@/components/ui/PageHeader";
import Link from "next/link";

export const metadata = { title: "About — iPlus TV" };

const pillars = [
  {
    icon: (
      <svg className="w-7 h-7 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    title: "Quranic Education",
    desc: "In-depth Quranic teachings, tafseer, and tajweed programs for all ages.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
      </svg>
    ),
    title: "Islamic Learning",
    desc: "Hadith, Fiqh, and comprehensive Islamic jurisprudence for daily life.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
      </svg>
    ),
    title: "Family Values",
    desc: "Programs dedicated to raising the next generation with strong Islamic values.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Social Reform",
    desc: "Addressing contemporary social issues through the lens of Islamic ethics.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
      </svg>
    ),
    title: "Spiritual Growth",
    desc: "Connecting individuals to their Creator through daily reminders and worship.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
    title: "Community Unity",
    desc: "Fostering peace, tolerance and brotherhood in the Muslim community.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="About iPlus TV" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10">
        {/* Hero text */}
        <div className="max-w-3xl mb-14">
          <p className="text-[#E50914] text-sm font-bold uppercase tracking-widest mb-3">
            Behtar Zindagi ke Liye
          </p>
          <h2 className="text-white text-3xl sm:text-4xl font-black leading-tight mb-5">
            Islamic Television for <br className="hidden sm:block" />
            the Modern Family
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-4">
            iPlus TV is an Islamic family television channel dedicated to producing and broadcasting
            interesting and beneficial programs about Islam. Our tagline,{" "}
            <em className="text-white">&ldquo;Behtar Zindagi ke Liye&rdquo;</em> (For a Better Life),
            captures our mission: to help Muslims lead lives enriched by the teachings of the Quran
            and Sunnah.
          </p>
          <p className="text-gray-400 text-base leading-relaxed">
            Based in Mumbai, Maharashtra, we serve diverse family segments — women, children, teens,
            the elderly, and professionals — with content that is authentic, accessible, and
            transformative. Our aim is to spread peace, tolerance, and a deeper understanding of
            Islam across India and beyond.
          </p>
        </div>

        {/* Mission / Vision cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-14">
          <div className="bg-[#1f1f1f] border border-[#2a2a2a] rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#E50914]/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <h3 className="text-white text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              To produce and broadcast interesting and beneficial programs about Islam, creating a
              positive change in Indian society by connecting people to their Creator and equipping
              families with Islamic knowledge for everyday life.
            </p>
          </div>
          <div className="bg-[#1f1f1f] border border-[#2a2a2a] rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#E50914]/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
            </div>
            <h3 className="text-white text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              To become the leading Islamic television platform in India, where every Muslim family
              finds guidance, inspiration, and spiritual nourishment — cultivating a generation
              grounded in faith, integrity, and service to humanity.
            </p>
          </div>
        </div>

        {/* Pillars */}
        <h3 className="text-white text-2xl font-bold mb-6">What We Offer</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="bg-[#1f1f1f] border border-[#2a2a2a] rounded-xl p-6 hover:border-[#E50914]/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#E50914]/10 flex items-center justify-center mb-3">
                {p.icon}
              </div>
              <h4 className="text-white font-semibold mb-2">{p.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#E50914]/10 to-transparent border border-[#E50914]/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-1">
            <h3 className="text-white text-xl font-bold mb-2">Support Our Mission</h3>
            <p className="text-gray-400 text-sm">
              Help us continue spreading Islamic knowledge. Your donation enables us to produce more
              programs and reach more families.
            </p>
          </div>
          <Link
            href="/support"
            className="px-6 py-2.5 bg-[#E50914] text-white font-semibold rounded-lg hover:bg-[#f40612] transition-colors text-sm shrink-0"
          >
            Donate Now →
          </Link>
        </div>
      </div>
    </div>
  );
}
