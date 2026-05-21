import HeroBanner from "@/components/home/HeroBanner";
import LivePlayer from "@/components/home/LivePlayer";
import ContentRow from "@/components/ui/ContentRow";
import ProgramCard from "@/components/ui/ProgramCard";
import { fetchPrograms, fetchSpeakers, fetchLiveStreamUrl, fetchTodayQuestion } from "@/lib/api";
import { Program, Speaker } from "@/lib/types";
import Link from "next/link";

export const revalidate = 300;

async function getData() {
  const [programs, speakers, streamUrl, todayQ] = await Promise.allSettled([
    fetchPrograms(),
    fetchSpeakers(),
    fetchLiveStreamUrl(),
    fetchTodayQuestion(),
  ]);
  return {
    programs:  programs.status  === "fulfilled" ? programs.value  : [] as Program[],
    speakers:  speakers.status  === "fulfilled" ? speakers.value  : [] as Speaker[],
    streamUrl: streamUrl.status === "fulfilled" ? streamUrl.value : "https://5dd3981940faa.streamlock.net:443/iplustv/iplustv/playlist.m3u8",
    todayQ:    todayQ.status    === "fulfilled" ? todayQ.value    : null,
  };
}

export default async function HomePage() {
  const { programs, speakers, streamUrl, todayQ } = await getData();

  return (
    <div className="bg-[#141414]">
      {/* Hero */}
      <HeroBanner />

      {/* Live Stream */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 mt-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2.5 h-2.5 bg-[#E50914] rounded-full animate-pulse" />
          <span className="text-white font-bold text-sm uppercase tracking-wider">Live Now</span>
          <span className="text-gray-500 text-xs">— iPlus TV 24/7</span>
        </div>
        <LivePlayer streamUrl={streamUrl} />
      </section>

      {/* Featured Programs */}
      {programs.length > 0 && (
        <ContentRow title="Featured Programs" viewAllHref="/programs">
          {programs.slice(0, 20).map((p, i) => (
            <ProgramCard key={`${p.id}-${i}`} item={p} type="program" />
          ))}
        </ContentRow>
      )}

      {/* Today's Question */}
      {todayQ && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-8 mt-10">
          <h2 className="text-white font-bold text-lg mb-4 uppercase tracking-wider">
            Today&apos;s Question
          </h2>
          <div className="bg-[#1f1f1f] border border-[#2a2a2a] rounded-xl p-6 sm:p-8">
            {todayQ.todayQuestion ? (
              <p className="text-white text-base sm:text-lg font-semibold">{todayQ.todayQuestion}</p>
            ) : (
              <p className="text-gray-400 text-sm italic">{todayQ.message}</p>
            )}

            {/* Previous question + correct answer */}
            {todayQ.previousQuestion && (
              <div className="mt-6 pt-5 border-t border-[#2a2a2a]">
                <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">Previous Question</p>
                <p className="text-gray-300 text-sm mb-3">{todayQ.previousQuestion.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {todayQ.previousQuestion.answers.map((a) => {
                    const isCorrect = a.answer_id === todayQ.previousQuestion!.correctAnswer.answer_id;
                    return (
                      <div
                        key={a.answer_id}
                        className={`px-4 py-2 rounded-lg text-sm border ${
                          isCorrect
                            ? "bg-green-900/30 border-green-600 text-green-300 font-semibold"
                            : "bg-[#2a2a2a] border-[#333] text-gray-400"
                        }`}
                      >
                        {isCorrect && <span className="mr-2">✓</span>}
                        {a.answer}
                      </div>
                    );
                  })}
                </div>

                {/* Winner */}
                {(todayQ.winner?.winnerDetail?.length ?? 0) > 0 && (
                  <div className="mt-4 flex items-center gap-3 bg-[#fff162]/10 border border-[#fff162]/30 rounded-lg px-4 py-3">
                    <span className="text-xl">🏆</span>
                    <div>
                      <p className="text-[#fff162] font-bold text-sm">
                        {todayQ.winner?.winnerDetail?.[0].winner_name}
                      </p>
                      <p className="text-gray-400 text-xs">{todayQ.winner?.winnerDetail?.[0].city}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Speakers */}
      {speakers.length > 0 && (
        <ContentRow title="Our Speakers" viewAllHref="/speakers">
          {speakers.slice(0, 20).map((s, i) => (
            <ProgramCard key={`${s.id}-${i}`} item={s} type="speaker" />
          ))}
        </ContentRow>
      )}

      {/* Stats */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 mt-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Programs",     value: `${programs.length}+` },
            { label: "Speakers",     value: `${speakers.length}+` },
            { label: "Years On Air", value: "10+" },
            { label: "Languages",    value: "3+" },
          ].map((stat) => (
            <div key={stat.label} className="bg-[#1f1f1f] rounded-xl p-6 text-center border border-[#2a2a2a]">
              <p className="text-[#E50914] text-3xl font-black">{stat.value}</p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* More Programs */}
      {programs.length > 20 && (
        <ContentRow title="More Programs" viewAllHref="/programs">
          {programs.slice(20, 40).map((p, i) => (
            <ProgramCard key={`${p.id}-more-${i}`} item={p} type="program" />
          ))}
        </ContentRow>
      )}

      {/* About Strip */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 mt-14 mb-4">
        <div className="bg-[#1f1f1f] rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-8 border border-[#2a2a2a]">
          <div className="flex-1">
            <h2 className="text-white text-2xl sm:text-3xl font-bold mb-3">About iPlus TV</h2>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              iPlus TV is an Islamic family television channel committed to producing and broadcasting
              beneficial programs about Islam. Our mission is to create a positive change in Indian
              society by connecting people to their Creator and spreading peace, tolerance, and
              understanding.
            </p>
            <Link href="/about" className="inline-block mt-4 text-[#E50914] text-sm font-semibold hover:underline">
              Learn More →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0">
            {["📖 Quran", "🎓 Education", "👨‍👩‍👧 Family", "🕌 Deen"].map((item) => (
              <div key={item} className="bg-[#2a2a2a] rounded-lg px-4 py-3 text-gray-300 text-sm text-center">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 mt-10">
        <div className="bg-gradient-to-r from-[#E50914]/10 to-transparent border border-[#E50914]/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6">
          <div className="flex-1">
            <h3 className="text-white text-xl font-bold mb-2">Watch Anywhere, Anytime</h3>
            <p className="text-gray-400 text-sm">
              Download the iPlus TV app and access all programs, speakers, and live content on your phone.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="https://play.google.com/store/apps/details?id=com.ionicframework.iplustv953422" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-white text-sm hover:border-[#E50914] transition-colors">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                <path d="M1.22 0.56a1.5 1.5 0 0 0-.47 1.12v20.64c0 .43.17.84.47 1.12l.06.06 11.56-11.56v-.27L1.28.5l-.06.06Z" fill="#4285F4"/>
                <path d="M16.69 15.95l-3.85-3.85v-.27l3.85-3.85.09.05 4.56 2.59c1.3.74 1.3 1.95 0 2.69l-4.56 2.59-.09.05Z" fill="#FBBC04"/>
                <path d="M16.78 15.9L12.84 12 1.22 23.44a1.5 1.5 0 0 0 1.92.06l13.64-7.6Z" fill="#34A853"/>
                <path d="M16.78 8.1 3.14.5A1.5 1.5 0 0 0 1.22.56L12.84 12l3.94-3.9Z" fill="#EA4335"/>
              </svg>
              Google Play
            </a>
            <a href="https://itunes.apple.com/us/app/iplus-tv-official/id1317506028?mt=8" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1f1f1f] border border-[#2a2a2a] rounded-lg text-white text-sm hover:border-[#E50914] transition-colors">
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              App Store
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
