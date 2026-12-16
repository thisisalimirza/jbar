"use client";

import { useState } from "react";

import type { MenuSectionView } from "@brask/site-editor";

export default function MenuView({ menu: MENU }: { menu: MenuSectionView[] }) {
  const [active, setActive] = useState(MENU[0]?.id ?? "");
  const section = MENU.find((s) => s.id === active) ?? MENU[0];
  const hh = MENU.find((s) => s.isHappyHour);

  return (
    <>
      <div className="pt-32 pb-16 bg-[#111009] border-b border-[#2E2820]">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-3">
            J Bar · 140 Huyshope Ave, Hartford
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl md:text-6xl font-light text-[#F5F0E8] mb-4"
          >
            Our Menu
          </h1>
          <p className="text-[#8A7E72] max-w-lg text-sm leading-relaxed">
            Our menu is just the beginning — we&apos;re still cooking up fresh
            ideas. Look forward to ongoing updates, new dishes, and seasonal
            favorites as we grow.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16">
        {/* Tab nav */}
        <div className="flex flex-wrap gap-1 border-b border-[#2E2820] mb-12 pb-0">
          {MENU.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`px-5 py-3 text-xs tracking-[0.15em] uppercase transition-all border-b-2 -mb-px ${
                active === s.id
                  ? "border-[#C8973A] text-[#C8973A]"
                  : s.isHappyHour
                  ? "border-transparent text-[#8A7E72] hover:text-[#E8B84B]"
                  : "border-transparent text-[#8A7E72] hover:text-[#F5F0E8]"
              }`}
            >
              {s.isHappyHour ? `★ ${s.label}` : s.label}
            </button>
          ))}
        </div>

        {/* Happy Hour special section */}
        {section?.isHappyHour && hh ? (
          <div>
            {/* Banner */}
            <div className="border border-[#C8973A]/40 p-8 mb-10 text-center">
              <p
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl md:text-4xl font-light text-[#F5F0E8] mb-2"
              >
                {hh.hhHeadline}
              </p>
              {hh.hhTimes && (
                <p className="text-[#C8973A] text-sm tracking-wide mb-1">
                  {hh.hhTimes}
                </p>
              )}
              {hh.hhWhere && (
                <p className="text-[#8A7E72] text-xs tracking-widest uppercase">
                  {hh.hhWhere}
                </p>
              )}
              {hh.hhFinePrint && (
                <p className="text-[#4A4038] text-xs mt-2">
                  {hh.hhFinePrint}
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {(hh.columns ?? []).map((col) => (
                <div key={col.title}>
                  <h2
                    style={{ fontFamily: "var(--font-display)" }}
                    className="text-2xl text-[#F5F0E8] mb-6 pb-3 border-b border-[#2E2820]"
                  >
                    {col.title}
                  </h2>
                  <div className="space-y-4">
                    {col.items.map((item) => (
                      <div key={item.name} className="flex justify-between items-start gap-4">
                        <div>
                          <p className="text-[#F5F0E8] text-sm font-medium">{item.name}</p>
                          {item.description && (
                            <p className="text-[#8A7E72] text-xs mt-0.5">{item.description}</p>
                          )}
                        </div>
                        <span className="shrink-0 text-[#C8973A] text-sm">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Regular menu grid */}
            <div className="grid sm:grid-cols-2 gap-px bg-[#2E2820] overflow-hidden">
              {(section?.items ?? []).map((item) => (
                <div key={item.name} className="bg-[#0A0908] p-6 sm:p-8 min-h-28">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3
                        style={{ fontFamily: "var(--font-display)" }}
                        className="text-xl text-[#F5F0E8] mb-1"
                      >
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="text-sm text-[#8A7E72] leading-relaxed">{item.description}</p>
                      )}
                      {item.note && (
                        <p className="text-xs text-[#C8973A] mt-2">{item.note}</p>
                      )}
                    </div>
                    <span className="shrink-0 text-[#C8973A] font-medium text-sm">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Sandwich footer note */}
            {section?.footer && (
              <p className="mt-4 text-center text-sm text-[#8A7E72] italic">
                {section.footer}
              </p>
            )}

            {/* Salad additions */}
            {section?.extras && (
              <div className="mt-10 p-6 border border-[#2E2820]">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8973A] mb-4">
                  {section.extrasTitle ?? "Additions"}
                </p>
                <div className="flex flex-wrap gap-x-8 gap-y-2">
                  {section.extras.map((e) => (
                    <div key={e.name} className="flex items-center gap-2 text-sm">
                      <span className="text-[#F5F0E8]">{e.name}</span>
                      <span className="text-[#C8973A]">{e.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Allergen disclaimer */}
        <p className="mt-12 text-center text-xs text-[#4A4038] tracking-wide leading-relaxed max-w-2xl mx-auto">
          Thoroughly cooking meats, poultry, shellfish, or eggs reduces the risk of foodborne illness.
          Our dishes may contain: milk, eggs, wheat, soy, peanuts, tree nuts, shellfish, gluten.
          Please notify your server of any allergies.
        </p>
      </div>
    </>
  );
}
