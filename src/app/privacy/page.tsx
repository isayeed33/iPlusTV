import PageHeader from "@/components/ui/PageHeader";

export const metadata = { title: "Privacy Policy — iPlus TV" };

export default function PrivacyPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Privacy Policy" />
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10 prose prose-invert prose-sm">
        <p className="text-gray-400 text-sm mb-6">Last updated: January 2024</p>
        {[
          {
            title: "Information We Collect",
            body: "We collect information you provide directly, such as when you submit a testimonial, contact form, or donation. This may include your name, email, phone number, and city.",
          },
          {
            title: "How We Use Information",
            body: "We use the information to respond to your enquiries, process donations, publish testimonials (with your consent), and improve our services.",
          },
          {
            title: "Third-Party Services",
            body: "We use YouTube to host and embed our video content. Your interaction with YouTube embeds is subject to Google's Privacy Policy. We also use payment processors for donations.",
          },
          {
            title: "Cookies",
            body: "Our website uses minimal cookies to ensure proper functionality. We do not use cookies for advertising or tracking purposes.",
          },
          {
            title: "Data Security",
            body: "We take reasonable precautions to protect your information. However, no method of transmission over the internet is 100% secure.",
          },
          {
            title: "Contact",
            body: "For privacy concerns, contact us at info@iplustv.com or call +91 9588888826.",
          },
        ].map((section) => (
          <section key={section.title} className="mb-8">
            <h2 className="text-white text-lg font-bold mb-2">{section.title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

