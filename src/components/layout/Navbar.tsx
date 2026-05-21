"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
} from "@headlessui/react";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Programs",
    href: "/programs",
    sub: [
      { label: "All Programs", href: "/programs" },
      { label: "Promos", href: "/promos" },
      { label: "Short Clips", href: "/shortclips" },
    ],
  },
  { label: "Speakers", href: "/speakers" },
  { label: "Schedule", href: "/schedule" },
  {
    label: "About",
    href: "/about",
    sub: [
      { label: "About iPlus TV", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Testimonials", href: "/testimonial" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.ionicframework.iplustv953422";
const APP_STORE_URL =
  "https://itunes.apple.com/us/app/iplus-tv-official/id1317506028?mt=8";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Disclosure
      as="nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#141414]/97 backdrop-blur-md shadow-xl shadow-black/30"
          : "bg-gradient-to-b from-black/95 via-black/70 to-transparent"
      }`}
    >
      {/* ── Top utility bar (desktop only) ── */}
      <div className="hidden md:block border-b border-white/[0.05] bg-black/40">
        <div className="max-w-[1400px] mx-auto px-8 h-9 flex items-center justify-between gap-4">
          {/* Phone */}
          <a
            href="tel:+919588888826"
            className="flex items-center gap-2 text-gray-400 text-xs hover:text-white transition-colors group"
          >
            <svg className="w-3.5 h-3.5 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
            </svg>
            <span className="text-gray-600">Get in touch:</span>
            <span className="text-gray-300 font-medium group-hover:text-white">+91 9588888826</span>
          </a>

          {/* App downloads */}
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-xs mr-1">Install App:</span>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 py-1 bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] rounded-md text-gray-300 hover:text-white text-[11px] transition-all"
            >
              {/* Google Play — official colorful logo */}
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none">
                <path d="M1.22 0.56a1.5 1.5 0 0 0-.47 1.12v20.64c0 .43.17.84.47 1.12l.06.06 11.56-11.56v-.27L1.28.5l-.06.06Z" fill="#4285F4"/>
                <path d="M16.69 15.95l-3.85-3.85v-.27l3.85-3.85.09.05 4.56 2.59c1.3.74 1.3 1.95 0 2.69l-4.56 2.59-.09.05Z" fill="#FBBC04"/>
                <path d="M16.78 15.9L12.84 12 1.22 23.44a1.5 1.5 0 0 0 1.92.06l13.64-7.6Z" fill="#34A853"/>
                <path d="M16.78 8.1 3.14.5A1.5 1.5 0 0 0 1.22.56L12.84 12l3.94-3.9Z" fill="#EA4335"/>
              </svg>
              Google Play
            </a>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 py-1 bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] rounded-md text-gray-300 hover:text-white text-[11px] transition-all"
            >
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              App Store
            </a>
          </div>
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 flex items-center h-16 sm:h-[70px] gap-4">
        {/* Logo — bigger */}
        <Link href="/" className="shrink-0 flex items-center">
          <Image
            src="/logo.png"
            alt="iPlus TV"
            width={150}
            height={60}
            className="hidden sm:block h-12 w-auto object-contain"
            priority
          />
          <Image
            src="/logo-mobile.png"
            alt="iPlus TV"
            width={110}
            height={44}
            className="sm:hidden h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-0.5 flex-1 ml-2">
          {navItems.map((item) =>
            item.sub ? (
              <li key={item.href}>
                <Menu as="div" className="relative">
                  <MenuButton className="flex items-center gap-1 px-3 py-2 text-sm text-gray-300 hover:text-white rounded-md hover:bg-white/[0.07] transition-colors">
                    {item.label}
                    <svg className="w-3 h-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                    </svg>
                  </MenuButton>
                  <MenuItems
                    transition
                    className="absolute top-full left-0 mt-2 w-52 rounded-xl bg-[#181818]/98 backdrop-blur-xl border border-white/[0.08] shadow-2xl shadow-black/70 py-1.5 focus:outline-none
                      origin-top-left transition ease-out duration-150
                      data-[closed]:opacity-0 data-[closed]:scale-95 data-[closed]:-translate-y-1"
                  >
                    {item.sub.map((s) => (
                      <MenuItem key={s.href}>
                        <Link
                          href={s.href}
                          className="block px-4 py-2.5 text-sm text-gray-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          {s.label}
                        </Link>
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded-md hover:bg-white/[0.07] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Donate + hamburger */}
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Link
            href="/support"
            className="hidden md:block px-4 py-2 bg-[#E50914] text-white text-sm font-bold rounded-md hover:bg-[#f40612] active:scale-95 transition-all"
          >
            Donate Now
          </Link>

          <DisclosureButton
            className="group md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-gray-300 hover:text-white hover:bg-white/[0.08] active:bg-white/[0.12] transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5 group-data-[open]:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
            <svg className="w-5 h-5 hidden group-data-[open]:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </DisclosureButton>
        </div>
      </div>

      {/* ── Mobile panel ── */}
      <DisclosurePanel
        transition
        className="md:hidden border-t border-white/[0.06] bg-[#0d0d0d]/98 backdrop-blur-2xl
          transition ease-out duration-200
          data-[closed]:opacity-0 data-[closed]:-translate-y-3"
      >
        <div className="px-4 pt-4 pb-6">
          {/* Phone + app links on mobile */}
          <div className="mb-4 pb-4 border-b border-white/[0.06] flex flex-col gap-2">
            <a href="tel:+919588888826" className="flex items-center gap-2 text-gray-400 text-sm">
              <svg className="w-4 h-4 text-[#E50914]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
              <span className="text-white font-medium">+91 9588888826</span>
            </a>
            <div className="flex gap-2">
              <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white/[0.06] border border-white/[0.08] rounded-lg text-gray-300 text-xs">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                  <path d="M1.22 0.56a1.5 1.5 0 0 0-.47 1.12v20.64c0 .43.17.84.47 1.12l.06.06 11.56-11.56v-.27L1.28.5l-.06.06Z" fill="#4285F4"/>
                  <path d="M16.69 15.95l-3.85-3.85v-.27l3.85-3.85.09.05 4.56 2.59c1.3.74 1.3 1.95 0 2.69l-4.56 2.59-.09.05Z" fill="#FBBC04"/>
                  <path d="M16.78 15.9L12.84 12 1.22 23.44a1.5 1.5 0 0 0 1.92.06l13.64-7.6Z" fill="#34A853"/>
                  <path d="M16.78 8.1 3.14.5A1.5 1.5 0 0 0 1.22.56L12.84 12l3.94-3.9Z" fill="#EA4335"/>
                </svg>
                Google Play
              </a>
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white/[0.06] border border-white/[0.08] rounded-lg text-gray-300 text-xs">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                App Store
              </a>
            </div>
          </div>

          {navItems.map((item) => (
            <div key={item.href}>
              <DisclosureButton
                as={Link}
                href={item.href}
                className="flex items-center justify-between w-full py-3.5 text-sm font-medium text-gray-200 hover:text-white border-b border-white/[0.05] transition-colors active:text-[#E50914]"
              >
                <span>{item.label}</span>
                {item.sub && (
                  <svg className="w-3.5 h-3.5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                  </svg>
                )}
              </DisclosureButton>
              {item.sub?.map((s) => (
                <DisclosureButton
                  as={Link}
                  key={s.href}
                  href={s.href}
                  className="flex items-center gap-3 w-full py-2.5 pl-4 text-sm text-gray-500 hover:text-gray-200 transition-colors active:text-white"
                >
                  <span className="w-1 h-1 rounded-full bg-[#E50914] shrink-0" />
                  {s.label}
                </DisclosureButton>
              ))}
            </div>
          ))}
          <div className="pt-5">
            <DisclosureButton
              as={Link}
              href="/support"
              className="block w-full py-3.5 bg-[#E50914] text-white font-bold text-sm rounded-xl text-center tracking-wide hover:bg-[#f40612] active:scale-[0.98] transition-all"
            >
              Donate Now
            </DisclosureButton>
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
