﻿import PageHeader from "@/components/ui/PageHeader";
import Image from "next/image";

export const metadata = { title: "Gallery — iPlus TV" };

// Gallery images are served from the live iplustv.com site
// We'll show a curated set fetched from the live domain
async function fetchGallery(): Promise<string[]> {
  try {
    const res = await fetch("https://www.iplustv.com/gallery", {
      next: { revalidate: 86400 },
    });
    const html = await res.text();
    const matches = html.matchAll(/upload\/gallery\/([^"']+\.(jpg|jpeg|png|webp))/gi);
    const images = [...new Set([...matches].map((m) => `https://www.iplustv.com/upload/gallery/${m[1]}`))];
    return images.slice(0, 60);
  } catch {
    return [];
  }
}

export default async function GalleryPage() {
  const images = await fetchGallery();

  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Gallery" subtitle="Photos from iPlus TV events and programs" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8">
        {images.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <svg className="w-14 h-14 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg>
            <p className="text-gray-400">Gallery coming soon.</p>
          </div>
        ) : (
          <div className="columns-2 sm:columns-3 md:columns-4 gap-3 space-y-3">
            {images.map((src, i) => (
              <div key={i} className="break-inside-avoid rounded-xl overflow-hidden bg-[#1f1f1f] group">
                <div className="relative">
                  <Image
                    src={src}
                    alt={`Gallery image ${i + 1}`}
                    width={400}
                    height={300}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

