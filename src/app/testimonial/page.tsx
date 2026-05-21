import PageHeader from "@/components/ui/PageHeader";
import TestimonialForm from "./TestimonialForm";

export const metadata = { title: "Testimonials — iPlus TV" };

const MOCK_TESTIMONIALS = [
  {
    name: "Ahmed Khan",
    city: "Mumbai",
    message: "iPlus TV has transformed how my family engages with Islamic knowledge. The programs are well-presented and highly educational.",
    avatar: "A",
  },
  {
    name: "Fatima Shaikh",
    city: "Pune",
    message: "Every morning I watch the Quran program. Alhamdulillah, it has brought so much peace and barakah into our home.",
    avatar: "F",
  },
  {
    name: "Mohammed Siddiqui",
    city: "Hyderabad",
    message: "The speakers on iPlus TV are outstanding. Their explanations of complex topics are so clear and relatable.",
    avatar: "M",
  },
  {
    name: "Zainab Ansari",
    city: "Delhi",
    message: "My children love the Islamic programs for kids. It is wonderful to see them learning their deen in an engaging way.",
    avatar: "Z",
  },
  {
    name: "Imran Qureshi",
    city: "Bangalore",
    message: "The schedule is packed with beneficial content. I especially love the Q&A sessions — they address real-life questions.",
    avatar: "I",
  },
  {
    name: "Nasreen Malik",
    city: "Chennai",
    message: "Behtar Zindagi ke Liye — this tagline truly reflects the channel. It has genuinely made our lives better.",
    avatar: "N",
  },
];

export default function TestimonialPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Testimonials" subtitle="What our viewers say" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10">
        {/* Testimonial grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {MOCK_TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-[#1f1f1f] border border-[#2a2a2a] rounded-2xl p-6 hover:border-[#E50914]/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#E50914] flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.city}</p>
                </div>
                <div className="ml-auto text-yellow-400 text-sm">â˜…â˜…â˜…â˜…â˜…</div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">&ldquo;{t.message}&rdquo;</p>
            </div>
          ))}
        </div>

        {/* Submit form */}
        <div className="max-w-xl mx-auto">
          <h2 className="text-white text-2xl font-bold mb-6 text-center">Share Your Experience</h2>
          <TestimonialForm />
        </div>
      </div>
    </div>
  );
}

