import PageHeader from "@/components/ui/PageHeader";

export const metadata = { title: "Refund Policy — iPlus TV" };

export default function RefundPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Refund Policy" />
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10">
        <p className="text-gray-400 text-sm mb-6">Last updated: January 2024</p>
        {[
          {
            title: "Donations",
            body: "Donations made to iPlus TV are voluntary contributions and are generally non-refundable. If you believe a donation was made in error, please contact us within 48 hours of the transaction.",
          },
          {
            title: "Refund Requests",
            body: "Refund requests must be submitted via email to info@iplustv.com with your transaction reference number, date of donation, and reason for the refund request.",
          },
          {
            title: "Processing",
            body: "Approved refunds will be processed within 7–10 business days to the original payment method. Processing times may vary depending on your bank or payment provider.",
          },
          {
            title: "Non-Refundable Items",
            body: "Donations allocated to specific completed projects or campaigns are non-refundable as the funds have already been disbursed.",
          },
          {
            title: "Contact Us",
            body: "For refund queries, email info@iplustv.com or call +91 9588888826 during business hours (10 AM – 6 PM IST, Monday–Friday).",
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

