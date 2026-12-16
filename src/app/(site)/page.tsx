import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Clock, ChevronRight, Star } from "lucide-react";
import { content, fmt } from "@/content/site";

const { shortDateParts, timeRange } = fmt;

export const revalidate = 60;

export default async function Home() {
  const [settings, hours, upcoming] = await Promise.all([content.getSettings(), content.getHours(), content.getUpcomingEvents()]);
  const img = settings.images;
  const site = {
    ...settings,
    heroImage: img.heroImage,
    jbarImage: img.jbarImage,
    domeImage: img.domeImage,
    cateringImage: img.cateringImage,
    foodImages: settings.imageLists.foodImages ?? [],
    hours,
  };
  const UPCOMING_EVENTS = upcoming.slice(0, 3);
  const TESTIMONIALS = site.testimonials;
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[620px] flex items-end overflow-hidden">
        {/* background */}
        <div className="absolute inset-0">
          <Image
            src={site.heroImage}
            alt="J Bar at Colt exterior — Hartford's historic Colt Complex"
            fill
            className="object-cover object-center"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/50 to-transparent" />
        </div>

        {/* gold accent line top */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8973A] to-transparent opacity-60" />

        {/* content */}
        <div className="relative z-10 w-full mx-auto max-w-7xl px-6 lg:px-12 pb-20 md:pb-28">
          <p className="text-[11px] tracking-[0.4em] uppercase text-[#C8973A] mb-4">
            Hartford, Connecticut
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl sm:text-7xl md:text-8xl font-light leading-none text-[#F5F0E8] mb-6"
          >
            Eat.&nbsp;Drink.
            <br />
            <em className="italic text-[#C8973A]">Have Fun.</em>
          </h1>
          <p className="text-[#8A7E72] max-w-md leading-relaxed mb-10">
            A neighborhood bar and premier event venue inside Hartford&apos;s
            historic Colt Complex. Good food, crafted drinks, unforgettable nights.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C8973A] text-[#0A0908] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#E8B84B] transition-colors"
            >
              View Menu
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#F5F0E8]/30 text-[#F5F0E8] text-xs font-semibold tracking-[0.15em] uppercase hover:border-[#C8973A] hover:text-[#C8973A] transition-colors"
            >
              Upcoming Events
            </Link>
          </div>
        </div>

        {/* scroll indicator */}
        <div className="absolute bottom-8 right-12 hidden md:flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#8A7E72] rotate-90 origin-center">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[#C8973A] to-transparent" />
        </div>
      </section>

      {/* ── TWO VENUES ── */}
      <section className="py-24 md:py-32 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#C8973A] mb-4">
            Two Venues, One Experience
          </p>
          <h2
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl md:text-5xl font-light text-[#F5F0E8]"
          >
            A New Era Begins
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* J Bar */}
          <div className="group relative overflow-hidden border border-[#2E2820] hover:border-[#C8973A]/40 transition-colors">
            <div className="aspect-[4/3] relative overflow-hidden">
              <Image
                src={site.jbarImage}
                alt="J Bar interior"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/30 to-transparent" />
            </div>
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#C8973A] mb-1">
                    Neighborhood Bar
                  </p>
                  <h3
                    style={{ fontFamily: "var(--font-display)" }}
                    className="text-3xl font-light text-[#F5F0E8]"
                  >
                    J Bar
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#C8973A]/10 border border-[#C8973A]/30 text-[#C8973A] text-[10px] tracking-widest uppercase">
                  Open Now
                </span>
              </div>
              <p className="text-[#8A7E72] text-sm leading-relaxed mb-6">
                Our cozy bar and dining room with a full menu, curated cocktails,
                and a welcoming patio. Private room available for up to 40 guests.
              </p>
              <div className="space-y-2 mb-6 text-sm">
                <div className="flex gap-3 items-start text-[#8A7E72]">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#C8973A]" />
                  <span>140 Huyshope Ave, Hartford, CT 06106</span>
                </div>
                <div className="flex gap-3 items-start text-[#8A7E72]">
                  <Clock size={14} className="mt-0.5 shrink-0 text-[#C8973A]" />
                  <span>{site.hours.jbar.summary}</span>
                </div>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 text-[#C8973A] text-xs tracking-[0.15em] uppercase hover:gap-3 transition-all"
              >
                View Menu <ChevronRight size={13} />
              </Link>
            </div>
          </div>

          {/* J Under the Dome */}
          <div className="group relative overflow-hidden border border-[#2E2820] hover:border-[#2A5480]/60 transition-colors">
            <div className="aspect-[4/3] relative overflow-hidden">
              <Image
                src={site.domeImage}
                alt="J Under the Dome event venue"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/30 to-transparent" />
            </div>
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#2A5480] mb-1">
                    Event Venue &amp; Catering
                  </p>
                  <h3
                    style={{ fontFamily: "var(--font-display)" }}
                    className="text-3xl font-light text-[#F5F0E8]"
                  >
                    J Under the Dome
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#1B3A5C]/20 border border-[#2A5480]/30 text-[#7EB3D8] text-[10px] tracking-widest uppercase">
                  150 Guests
                </span>
              </div>
              <p className="text-[#8A7E72] text-sm leading-relaxed mb-6">
                Hartford&apos;s most distinctive event space, beneath the iconic
                Colt Dome. Host weddings, corporate events, live music, and
                private celebrations.
              </p>
              <div className="space-y-2 mb-6 text-sm">
                <div className="flex gap-3 items-start text-[#8A7E72]">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-[#2A5480]" />
                  <span>1 Sequassen St, Hartford, CT 06106</span>
                </div>
                <div className="flex gap-3 items-start text-[#8A7E72]">
                  <Clock size={14} className="mt-0.5 shrink-0 text-[#2A5480]" />
                  <span>{site.hours.dome.summary}</span>
                </div>
              </div>
              <Link
                href="/catering"
                className="inline-flex items-center gap-2 text-[#7EB3D8] text-xs tracking-[0.15em] uppercase hover:gap-3 transition-all"
              >
                Plan Your Event <ChevronRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section className="bg-[#111009] border-y border-[#2E2820] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase text-[#C8973A] mb-3">
                What&apos;s On
              </p>
              <h2
                style={{ fontFamily: "var(--font-display)" }}
                className="text-4xl font-light text-[#F5F0E8]"
              >
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className="hidden sm:inline-flex items-center gap-2 text-[#8A7E72] text-xs tracking-[0.15em] uppercase hover:text-[#C8973A] transition-colors"
            >
              All Events <ArrowRight size={13} />
            </Link>
          </div>

          <div className="divide-y divide-[#2E2820]">
            {UPCOMING_EVENTS.length === 0 && (
              <div className="py-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                <div className="flex-1">
                  <h3
                    className="text-lg text-[#F5F0E8]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    New events are posted here soon.
                  </h3>
                  <p className="text-sm text-[#8A7E72]">
                    Dueling pianos, community nights and more under the Colt Dome. Follow along for the next date.
                  </p>
                </div>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-5 py-2 border border-[#C8973A]/40 text-[#C8973A] text-xs tracking-[0.15em] uppercase hover:bg-[#C8973A] hover:text-[#0A0908] transition-all"
                >
                  Follow on Instagram
                </a>
              </div>
            )}
            {UPCOMING_EVENTS.map((ev) => (
              <div
                key={ev.title + ev.startsAt}
                className="py-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 group"
              >
                <div className="w-16 shrink-0 text-center">
                  <p className="text-xl font-light text-[#C8973A]" style={{ fontFamily: "var(--font-display)" }}>
                    {shortDateParts(ev.startsAt)[1]}
                  </p>
                  <p className="text-[10px] tracking-widest uppercase text-[#8A7E72]">
                    {shortDateParts(ev.startsAt)[0]}
                  </p>
                </div>
                <div className="h-px w-8 sm:w-px sm:h-8 bg-[#2E2820] shrink-0" />
                <div className="flex-1">
                  <h3
                    className="text-lg text-[#F5F0E8] group-hover:text-[#C8973A] transition-colors"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {ev.title}
                  </h3>
                  <p className="text-sm text-[#8A7E72]">
                    {ev.venue} · {timeRange(ev.startsAt, ev.endsAt)}
                  </p>
                </div>
                {ev.ticketUrl ? (
                  <a
                    href={ev.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-5 py-2 border border-[#C8973A]/40 text-[#C8973A] text-xs tracking-[0.15em] uppercase hover:bg-[#C8973A] hover:text-[#0A0908] transition-all"
                  >
                    Get Tickets
                  </a>
                ) : (
                  <Link
                    href="/events"
                    className="shrink-0 px-5 py-2 border border-[#C8973A]/40 text-[#C8973A] text-xs tracking-[0.15em] uppercase hover:bg-[#C8973A] hover:text-[#0A0908] transition-all"
                  >
                    Details
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 sm:hidden">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-[#8A7E72] text-xs tracking-[0.15em] uppercase hover:text-[#C8973A] transition-colors"
            >
              View all events <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOD HIGHLIGHT ── */}
      <section className="py-24 md:py-32 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#C8973A] mb-4">
              Kitchen &amp; Bar
            </p>
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl md:text-5xl font-light text-[#F5F0E8] leading-tight mb-6"
            >
              Great food,
              <br />
              <em className="italic">crafted drinks.</em>
            </h2>
            <p className="text-[#8A7E72] leading-relaxed mb-8">
              From handcrafted appetizers to satisfying mains, our kitchen brings
              bold flavors to every plate. Pair with a cocktail, local draft, or
              curated wine — our bar team will take care of the rest.
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C8973A] text-[#0A0908] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#E8B84B] transition-colors"
            >
              Explore the Menu
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {site.foodImages.map(({ src, alt }) => (
              <div key={src} className="aspect-square relative overflow-hidden">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-[#111009] border-y border-[#2E2820] py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#C8973A] mb-3">
            What People Are Saying
          </p>
          <div className="flex justify-center gap-1 mb-12">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="#C8973A" className="text-[#C8973A]" />
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map(({ quote, author }) => (
              <figure key={author} className="text-left p-8 border border-[#2E2820]">
                <blockquote className="text-[#8A7E72] text-sm leading-relaxed italic mb-6">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <figcaption className="text-[#C8973A] text-xs tracking-[0.2em] uppercase">
                  — {author}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATERING CTA ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={site.cateringImage}
            alt="Event space at J Under the Dome"
            fill
            className="object-cover object-center"
            unoptimized
          />
          <div className="absolute inset-0 bg-[#0A0908]/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-4">
            Private Events &amp; Catering
          </p>
          <h2
            style={{ fontFamily: "var(--font-display)" }}
            className="text-4xl md:text-6xl font-light text-[#F5F0E8] mb-6"
          >
            Our Table or Yours
          </h2>
          <p className="text-[#8A7E72] max-w-xl mx-auto leading-relaxed mb-10">
            From intimate gatherings of 10 to grand celebrations under the Colt
            Dome, we bring the same commitment to excellence wherever you
            celebrate.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/catering"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C8973A] text-[#0A0908] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#E8B84B] transition-colors"
            >
              Explore Catering
              <ArrowRight size={14} />
            </Link>
            <a
              href={`mailto:${site.contactEmail}`}
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#F5F0E8]/30 text-[#F5F0E8] text-xs font-semibold tracking-[0.15em] uppercase hover:border-[#C8973A] hover:text-[#C8973A] transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
