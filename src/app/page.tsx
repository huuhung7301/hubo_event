"use client";

import Link from "next/link";
import React, { useState } from "react";
import AboutSection from "./_components/about";
import ClosingSection from "./_components/closingSection";
import PinterestGallery from "./_components/pinterestGallery";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-sans text-white">
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
        >
          <source src="/background_vid.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,rgba(20,16,13,0.58)_0%,rgba(20,16,13,0.22)_38%,rgba(20,16,13,0.68)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.32)_100%)]" />

        {/* 2. Navigation Bar */}
        <header className="relative z-50 mx-auto flex w-[90%] max-w-7xl items-center justify-between py-6">
          <Link href="/" className="flex items-baseline gap-2 text-white">
            <span className="font-serif text-3xl font-medium tracking-[0.06em]">U</span>
            <span className="text-sm font-semibold uppercase tracking-[0.28em]">Events</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="/#gallery" className="text-sm font-medium text-white/80 transition hover:text-white">
              Gallery
            </Link>
            <Link href="/#about" className="text-sm font-medium text-white/80 transition hover:text-white">
              About
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/40 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-all hover:border-[#d5bda3] hover:bg-[#d5bda3]"
            >
              Enquire now
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-black/20 p-2 md:hidden"
            aria-label="Toggle Menu"
          >
            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${isMenuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${isMenuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition-all duration-300 ${isMenuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>

          {/* Mobile Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute top-full left-0 mt-2 w-full rounded-xl border border-white/10 bg-black/95 p-6 shadow-xl backdrop-blur-lg md:hidden">
              <nav className="flex flex-col gap-4 text-center">
                <Link
                  href="/events"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-gray-200 hover:text-white"
                >
                  Events
                </Link>
                <Link
                  href="/#gallery"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-gray-200 hover:text-white"
                >
                  Gallery
                </Link>
                <Link
                  href="/#about"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-gray-200 hover:text-white"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg bg-white py-2.5 text-base font-semibold text-black"
                >
                  Contact Us
                </Link>
              </nav>
            </div>
          )}
        </header>

        {/* 3. Welcome / Hero Area */}
        <main className="flex min-h-[calc(100svh-88px)] flex-col items-center justify-center px-6 pb-16 pt-8 text-center">
          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.38em] text-[#e1cbb5]">
              Bespoke celebrations in Melbourne
            </p>
            <h1 className="font-serif text-5xl font-medium leading-[0.98] tracking-wide text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              Beautifully styled
              <span className="mt-2 block italic text-[#ead7c2]">memorable events</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-pretty text-sm leading-7 text-white/80 sm:text-base md:text-lg md:leading-8">
              Thoughtful event planning and exquisite styling, designed around your story and brought to life with every beautiful detail.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="w-full rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gray-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d5bda3] sm:w-auto"
              >
                Plan your event
              </Link>
              <Link
                href="/#gallery"
                className="w-full rounded-full border border-white/35 bg-black/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/70 hover:bg-white/10 sm:w-auto"
              >
                Explore the gallery
              </Link>
            </div>
          </div>
        </main>
      </section>
      <PinterestGallery />
      <AboutSection />
      <ClosingSection />
    </div>
  );
}
