import PageHeader from "@/components/ui/PageHeader";

export const metadata = { title: "Terms of Use — iPlus TV" };

export default function TermsPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Terms of Use" />
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10">
        <p className="text-gray-400 text-sm mb-6">Last updated: January 2024</p>
        {[
          {
            title: "Acceptance of Terms",
            body: "By accessing and using iplustv.com, you accept and agree to be bound by these Terms of Use and our Privacy Policy.",
          },
          {
            title: "Content Ownership",
            body: "All content on iPlus TV — including videos, images, text, and program material — is the property of iPlus TV and its content partners. Reproduction without written permission is prohibited.",
          },
          {
            title: "Permitted Use",
            body: "You may view and share content for personal, non-commercial use. You must not copy, distribute, or create derivative works without our express permission.",
          },
          {
            title: "User Submissions",
            body: "By submitting a testimonial or contact form, you grant iPlus TV the right to use your submission for promotional purposes, subject to review.",
          },
          {
            title: "Disclaimer",
            body: "Content is provided for educational and informational purposes. iPlus TV does not guarantee the completeness or accuracy of all content and is not responsible for actions taken based on the content.",
          },
          {
            title: "Governing Law",
            body: "These terms are governed by the laws of India. Disputes shall be subject to the jurisdiction of courts in Mumbai, Maharashtra.",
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

