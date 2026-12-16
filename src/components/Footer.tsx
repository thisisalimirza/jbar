import Link from "next/link";
import { MapPin, Clock, Mail } from "lucide-react";
import { content } from "@/content/site";

function FacebookIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

export default async function Footer() {
  const [settings, hours] = await Promise.all([content.getSettings(), content.getHours()]);
  const site = { ...settings, hours };
  return (
    <footer className="bg-[#111009] border-t border-[#2E2820]">
      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 grid gap-12 md:grid-cols-3">
        {/* Brand */}
        <div>
          <p
            style={{ fontFamily: "var(--font-display)" }}
            className="text-3xl font-light tracking-widest text-[#F5F0E8] mb-1"
          >
            J BAR
          </p>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#8A7E72] mb-6">
            at Colt · Hartford, CT
          </p>
          <p className="text-[#8A7E72] text-sm leading-relaxed max-w-xs">
            A cozy neighborhood bar and premier event venue inside Hartford&apos;s
            historic Colt Complex.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 border border-[#2E2820] flex items-center justify-center text-[#8A7E72] hover:border-[#C8973A] hover:text-[#C8973A] transition-colors"
            >
              <FacebookIcon />
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 border border-[#2E2820] flex items-center justify-center text-[#8A7E72] hover:border-[#C8973A] hover:text-[#C8973A] transition-colors"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        {/* J Bar */}
        <div>
          <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#C8973A] mb-6">
            J Bar
          </h3>
          <div className="space-y-3 text-sm text-[#8A7E72]">
            <div className="flex gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#C8973A]" />
              <div>
                <p>140 Huyshope Ave</p>
                <p>Hartford, CT 06106</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock size={15} className="mt-0.5 shrink-0 text-[#C8973A]" />
              <div>
                {site.hours.jbar.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* J Under the Dome + contact */}
        <div>
          <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#C8973A] mb-6">
            J Under the Dome
          </h3>
          <div className="space-y-3 text-sm text-[#8A7E72] mb-8">
            <div className="flex gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#C8973A]" />
              <div>
                <p>1 Sequassen St</p>
                <p>Hartford, CT 06106</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock size={15} className="mt-0.5 shrink-0 text-[#C8973A]" />
              <div>
                {site.hours.dome.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <a
              href={`mailto:${site.contactEmail}`}
              className="flex items-center gap-2 text-sm text-[#8A7E72] hover:text-[#C8973A] transition-colors"
            >
              <Mail size={14} />
              {site.contactEmail}
            </a>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <div className="border-t border-[#2E2820]">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <nav className="flex flex-wrap gap-6 justify-center">
            {[
              ["Home", "/"],
              ["Menu", "/menu"],
              ["Events", "/events"],
              ["Catering", "/catering"],
              ["Gallery", "/gallery"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="text-[11px] tracking-[0.15em] uppercase text-[#8A7E72] hover:text-[#C8973A] transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
          <p className="text-[11px] text-[#4A4038]">
            © {new Date().getFullYear()} J Bar at Colt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
