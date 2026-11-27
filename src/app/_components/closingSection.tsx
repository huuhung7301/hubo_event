import Link from "next/link";

export default function ClosingSection() {
  return (
    <footer className="w-full bg-[#171717] text-white">
      <section className="relative overflow-hidden px-6 py-20 text-center md:py-28">
        <div
          aria-hidden="true"
          className="absolute top-12 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#d5bda3]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d5bda3]">
            Your celebration starts here
          </p>
          <h2 className="mt-5 font-serif text-4xl font-light leading-tight tracking-wide sm:text-5xl md:text-6xl">
            Let&apos;s create something
            <span className="block text-[#d5bda3]">unforgettable.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
            Tell us about your event, your style and your vision. We would love to help bring it to life.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d5bda3] hover:shadow-lg"
          >
            Start planning
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <div className="border-t border-white/10 px-6 py-7">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-sm text-gray-400 sm:flex-row">
          <Link href="/" className="text-lg font-black tracking-wider text-white">
            U Events
          </Link>
          <p className="text-center">© {new Date().getFullYear()} U Events. All rights reserved.</p>
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
