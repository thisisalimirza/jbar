import { MapPin, Clock, Calendar } from "lucide-react";
import { getEvents } from "@/content/jbar";

export const revalidate = 600;

export default async function EventsPage() {
  const { cards: EVENTS, saveTheDates: UPCOMING_MONTHS, saveTheDatesLabel } = await getEvents();
  return (
    <>
      <div className="pt-32 pb-16 bg-[#111009] border-b border-[#2E2820]">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-3">
            J Under the Dome
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl md:text-6xl font-light text-[#F5F0E8] mb-4"
          >
            Events
          </h1>
          <p className="text-[#8A7E72] max-w-lg">
            Live entertainment, community nights, and private celebrations — all
            beneath Hartford's most iconic dome. For group seating, contact us at
            least 48 hours before the event.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 space-y-8">
        {EVENTS.map((ev) => (
          <article
            key={ev.title + ev.date}
            className={`border ${ev.featured ? "border-[#C8973A]/40" : "border-[#2E2820]"} overflow-hidden`}
          >
            {ev.featured && (
              <div className="bg-[#C8973A] px-6 py-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#0A0908] font-semibold">
                  Next Up
                </span>
              </div>
            )}
            <div className="p-8 sm:p-10">
              <div className="grid sm:grid-cols-3 gap-8">
                <div className="sm:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar size={14} className="text-[#C8973A]" />
                    <span className="text-sm text-[#8A7E72]">{ev.date}</span>
                  </div>
                  <h2
                    style={{ fontFamily: "var(--font-display)" }}
                    className="text-3xl md:text-4xl font-light text-[#F5F0E8] mb-4"
                  >
                    {ev.title}
                  </h2>
                  <p className="text-[#8A7E72] leading-relaxed mb-6">{ev.description}</p>
                  <div className="flex flex-col gap-2 text-sm">
                    <div className="flex items-center gap-2 text-[#8A7E72]">
                      <MapPin size={13} className="text-[#C8973A]" />
                      {ev.venue} · {ev.address}
                    </div>
                    {ev.time && (
                      <div className="flex items-center gap-2 text-[#8A7E72]">
                        <Clock size={13} className="text-[#C8973A]" />
                        {ev.time}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6">
                  {ev.price && (
                  <div className="p-6 bg-[#111009] border border-[#2E2820]">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#8A7E72] mb-2">Pricing</p>
                    <p className="text-[#F5F0E8] text-lg font-light" style={{ fontFamily: "var(--font-display)" }}>
                      {ev.price}
                    </p>
                  </div>
                  )}
                  <div className="space-y-3">
                    {ev.tickets && (
                    <a
                      href={ev.tickets}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center px-6 py-3 bg-[#C8973A] text-[#0A0908] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#E8B84B] transition-colors"
                    >
                      Get Tickets
                    </a>
                    )}
                    <a
                      href="mailto:Kris@JBaratColt.com"
                      className="block text-center px-6 py-3 border border-[#2E2820] text-[#8A7E72] text-xs tracking-[0.15em] uppercase hover:border-[#C8973A] hover:text-[#C8973A] transition-colors"
                    >
                      Group Seating
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Future dates */}
        {UPCOMING_MONTHS.length > 0 && (
        <div className="mt-16 p-8 border border-[#2E2820]">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8973A] mb-6">
            {saveTheDatesLabel}
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {UPCOMING_MONTHS.map((d) => (
              <div key={d} className="flex items-center gap-3 text-sm text-[#8A7E72]">
                <span className="w-1 h-1 rounded-full bg-[#C8973A] shrink-0" />
                {d}
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Private events CTA */}
        <div className="mt-8 p-8 bg-[#111009] border border-[#2E2820] text-center">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#C8973A] mb-3">
            Host Your Own Event
          </p>
          <h3
            style={{ fontFamily: "var(--font-display)" }}
            className="text-3xl font-light text-[#F5F0E8] mb-4"
          >
            Book J Under the Dome
          </h3>
          <p className="text-[#8A7E72] max-w-md mx-auto mb-6 text-sm">
            Corporate events, weddings, birthdays, and more — our team will
            make it unforgettable. Capacity up to 150 guests.
          </p>
          <a
            href="mailto:Kris@JBaratColt.com"
            className="inline-flex items-center gap-2 px-7 py-3 border border-[#C8973A] text-[#C8973A] text-xs tracking-[0.15em] uppercase hover:bg-[#C8973A] hover:text-[#0A0908] transition-all"
          >
            Contact Us to Book
          </a>
        </div>
      </div>
    </>
  );
}
