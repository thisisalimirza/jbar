import { Check, MapPin, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { content } from "@/content/site";

export const revalidate = 60;

const SPACES = [
  {
    name: "J Bar Private Room",
    capacity: "Up to 40 guests",
    address: "140 Huyshope Ave, Hartford, CT",
    description:
      "An intimate, fully appointed private dining room within J Bar. Perfect for rehearsal dinners, birthday celebrations, business lunches, and small corporate events.",
    features: [
      "Private bar access",
      "Full kitchen support",
      "AV equipment available",
      "Free on-site parking",
    ],
    img: "privateRoomImage",
    accent: "#C8973A",
  },
  {
    name: "J Under the Dome",
    capacity: "Up to 150 guests",
    address: "1 Sequassen St, Hartford, CT",
    description:
      "Hartford's most distinctive event venue. Grand cathedral-like space beneath the iconic Colt Dome — the perfect backdrop for weddings, galas, corporate functions, and large celebrations.",
    features: [
      "150-guest capacity",
      "Dedicated event staff",
      "Custom decor options",
      "Full catering & bar",
      "On-site parking",
      "Stunning architectural backdrop",
    ],
    img: "domeEventImage",
    accent: "#2A5480",
  },
];

const SERVICES = [
  { label: "Custom Menu Design", desc: "Work with our team to craft a menu that fits your vision and dietary needs." },
  { label: "Beverage Service", desc: "Full bar with curated cocktails, wine, beer, and non-alcoholic options." },
  { label: "Linens & Décor", desc: "Table linens, centerpiece options, and custom décor to match your theme." },
  { label: "Professional Staff", desc: "Experienced event servers and coordinators to ensure a seamless experience." },
  { label: "Off-Site Catering", desc: "Our team can bring the full J Bar experience to your location." },
  { label: "Day-of Coordination", desc: "A dedicated point of contact to manage the event from setup to breakdown." },
];

export default async function CateringPage() {
  const settings = await content.getSettings();
  const email = settings.contactEmail;
  return (
    <>
      {/* Header */}
      <div className="pt-32 pb-16 bg-[#111009] border-b border-[#2E2820]">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-3">
            Private Events & Catering
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl md:text-6xl font-light text-[#F5F0E8] mb-4"
          >
            Our Table or Yours
          </h1>
          <p className="text-[#8A7E72] max-w-xl">
            From intimate gatherings to grand celebrations — two unique spaces,
            one team committed to making your event exceptional.
          </p>
        </div>
      </div>

      {/* Venue spaces */}
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-20 space-y-8">
        {SPACES.map((space) => (
          <div key={space.name} className="grid md:grid-cols-2 border border-[#2E2820] overflow-hidden group">
            <div className="relative aspect-video md:aspect-auto min-h-64 overflow-hidden">
              <Image
                src={settings.images[space.img]}
                alt={space.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A0908]/40" />
            </div>
            <div className="p-8 md:p-12">
              <p
                className="text-[10px] tracking-[0.3em] uppercase mb-2"
                style={{ color: space.accent }}
              >
                Event Space
              </p>
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl md:text-4xl font-light text-[#F5F0E8] mb-2"
              >
                {space.name}
              </h2>
              <div className="flex items-center gap-4 mb-5">
                <span className="flex items-center gap-1.5 text-sm text-[#8A7E72]">
                  <Users size={13} style={{ color: space.accent }} />
                  {space.capacity}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-[#8A7E72]">
                  <MapPin size={13} style={{ color: space.accent }} />
                  {space.address}
                </span>
              </div>
              <p className="text-[#8A7E72] text-sm leading-relaxed mb-8">{space.description}</p>
              <ul className="grid grid-cols-2 gap-2 mb-8">
                {space.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-[#8A7E72]">
                    <Check size={12} style={{ color: space.accent }} className="shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 px-6 py-3 border text-xs tracking-[0.15em] uppercase transition-all hover:opacity-90"
                style={{ borderColor: space.accent, color: space.accent }}
              >
                Inquire About This Space
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Services grid */}
      <div className="bg-[#111009] border-y border-[#2E2820] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="text-center mb-14">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-3">
              What We Offer
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl font-light text-[#F5F0E8]"
            >
              Comprehensive Event Services
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.label} className="p-6 border border-[#2E2820] hover:border-[#C8973A]/30 transition-colors">
                <h3
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-xl text-[#F5F0E8] mb-2"
                >
                  {s.label}
                </h3>
                <p className="text-sm text-[#8A7E72] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="mx-auto max-w-3xl px-6 lg:px-12 py-24 text-center">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-4">
          Ready to Plan?
        </p>
        <h2
          style={{ fontFamily: "var(--font-display)" }}
          className="text-4xl md:text-5xl font-light text-[#F5F0E8] mb-6"
        >
          Let's Make It Happen
        </h2>
        <p className="text-[#8A7E72] leading-relaxed mb-10 max-w-xl mx-auto">
          Tell us about your event — the date, size, and vision — and we'll work
          together to bring it to life. Reach out to start planning.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#C8973A] text-[#0A0908] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#E8B84B] transition-colors"
          >
            Email {email}
            <ArrowRight size={14} />
          </a>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#2E2820] text-[#8A7E72] text-xs tracking-[0.15em] uppercase hover:border-[#C8973A] hover:text-[#C8973A] transition-colors"
          >
            See Upcoming Events
          </Link>
        </div>
      </div>
    </>
  );
}
