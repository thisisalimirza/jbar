"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Events" },
  { href: "/catering", label: "Catering" },
  { href: "/gallery", label: "Gallery" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "bg-[#111009]/95 backdrop-blur border-b border-[#2E2820]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span
            style={{ fontFamily: "var(--font-display)" }}
            className="text-2xl md:text-3xl font-light tracking-widest text-[#F5F0E8] group-hover:text-[#C8973A] transition-colors"
          >
            J BAR
          </span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#8A7E72]">
            at Colt · Hartford
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-xs tracking-[0.15em] uppercase transition-colors ${
                pathname === href
                  ? "text-[#C8973A]"
                  : "text-[#8A7E72] hover:text-[#F5F0E8]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/events"
            className="ml-4 px-5 py-2 border border-[#C8973A] text-[#C8973A] text-xs tracking-[0.15em] uppercase hover:bg-[#C8973A] hover:text-[#0A0908] transition-all"
          >
            Book Now
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#F5F0E8] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav className="md:hidden bg-[#111009] border-t border-[#2E2820] px-6 pb-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block py-4 border-b border-[#2E2820] text-sm tracking-[0.15em] uppercase ${
                pathname === href ? "text-[#C8973A]" : "text-[#8A7E72]"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/events"
            className="block mt-4 text-center py-3 border border-[#C8973A] text-[#C8973A] text-xs tracking-[0.15em] uppercase"
          >
            Book a Private Event
          </Link>
        </nav>
      )}
    </header>
  );
}
