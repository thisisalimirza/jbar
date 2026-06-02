"use client";

import { useState } from "react";

type MenuItem = { name: string; description?: string; price: string; note?: string };
type MenuSection = { id: string; label: string; items: MenuItem[]; footer?: string; extras?: MenuItem[] };

const MENU: MenuSection[] = [
  {
    id: "first-plates",
    label: "First Plates",
    items: [
      { name: "Crabcakes", description: "Baby Arugula & Lemon Drizzle", price: "$16" },
      { name: "Bruschetta", description: "Tomatoes, Goat Cheese, Balsamic", price: "$10" },
      { name: "Tuna Sashimi", description: "Sesame Crusted, Wasabi Aioli", price: "$14" },
      { name: "Spinach Artichoke Dip", description: "Pita Bread", price: "$12" },
      { name: "Filet Crostini", description: "Goat Cheese, Pico, Spicy Aioli", price: "$16" },
      { name: "New England Clam Chowder", price: "$10" },
      { name: "Soup of the Day", description: "Ask your server", price: "$8" },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    items: [
      { name: "Greek", description: "Mixed Greens, Feta, Cucumber, Tomatoes, Olives, Red Onion, House Italian", price: "$12" },
      { name: "Baby Arugula", description: "Shaved Parmesan, Lemon Juice, Extra Virgin Olive Oil, Black Pepper, Red Onion", price: "$12" },
      { name: "J Signature", description: "Pears, Candied Pecans, Gorgonzola Cheese, Dried Cranberries, Sweet Balsamic", price: "$12" },
      { name: "Caesar", description: "Crisp Romaine, Garlic Croutons, Parmesan Cheese, House Caesar Dressing", price: "$12" },
      { name: "Special", description: "Mixed Greens, Mozzarella, Cucumber, Tomatoes, Olives, Pepperoncini, House Italian", price: "$12" },
      { name: "Nick's Tuna Plate", description: "Our Special Salad with 2 Scoops of Tuna Fish", price: "$18" },
      { name: "Roasted Beet", description: "Mixed Baby Greens, Goat Cheese, Candied Pecans, Sweet Balsamic", price: "$14" },
    ],
    extras: [
      { name: "Tuna Fish", price: "+$6" },
      { name: "Grilled Chicken", price: "+$8" },
      { name: "Shrimp", price: "+$12" },
      { name: "Salmon", price: "+$15" },
      { name: "Ahi Tuna", price: "+$15" },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    items: [
      { name: "Brie LT", description: "Bacon, Sun Dried Tomato Aioli, Arugula, Focaccia Bread", price: "$16" },
      { name: "Athenian Chicken Wrap", description: "Kalamata Olives, Feta Cheese, Tomatoes, Purple Onion, Balsamic", price: "$16" },
      { name: "Turkey BLT Wrap", description: "Lettuce, Tomato, Mayo", price: "$14" },
      { name: "Eggplant Sandwich", description: "Breaded Eggplant, Roasted Peppers, Mozzarella, Marinara, Kaiser", price: "$15" },
      { name: "Meatball Parm", description: "Provolone, Roasted Peppers, Marinara, Kaiser", price: "$16" },
      { name: "Gyro", description: "Seasoned Beef and Lamb, Tzatziki, Tomatoes, Onions", price: "$15" },
      { name: "Beef Tenderloin", description: "Shaved Filet, Goat Cheese, Arugula, Spicy Aioli, Ciabatta", price: "$22" },
      { name: "Tuna Fish", description: "Provolone, Lettuce, Tomato, Kaiser", price: "$14" },
    ],
    footer: "Served with German Potato Salad, Cole Slaw, or Garden Salad",
  },
  {
    id: "classics",
    label: "The Classics",
    items: [
      { name: "Chicken Riggies", description: "Pesto, Mixed Herbs, Spicy Tomato Cream Blush Sauce, Penne", price: "$22" },
      { name: "Penne ala Vodka", description: "Onions, Sun Dried Tomatoes, Mushrooms, Light Cream Sauce", price: "$20", note: "Add Shrimp +$12" },
      { name: "Eggplant Parm", description: "Breaded Eggplant, Basil, Marinara, Mozzarella & Parmesan, Penne", price: "$24" },
      { name: "Stuffed Eggplant", description: "Breaded Eggplant, Ricotta & Mozzarella Cheese, Marinara", price: "$24" },
      { name: "Lasagna", description: "Seasoned Beef, Ricotta and Mozzarella Cheese, Marinara", price: "$24" },
    ],
  },
  {
    id: "happy-hour",
    label: "Happy Hour",
    items: [],
  },
];

const HAPPY_HOUR_SHAREABLES: MenuItem[] = [
  { name: "Cheese Board", description: "Artisanal cheeses, olives, crackers, grapes", price: "$12" },
  { name: "Meatballs", description: "Marinara, ricotta, focaccia bread", price: "$12" },
  { name: "Roasted Brussels Sprouts", description: "Bacon, goat cheese crumbles, balsamic", price: "$8" },
  { name: "Tacos (3)", description: "Beef, veggie, or chicken", price: "$12" },
  { name: "Buffalo Chicken Dip", description: "Crackers", price: "$8" },
  { name: "Spinach Artichoke Dip", description: "Pita bread", price: "$8" },
];

const HAPPY_HOUR_BEVERAGES: MenuItem[] = [
  { name: "Drafts", description: "Angry Orchard · Mich Ultra · Sam Seasonal", price: "$4" },
  { name: "IPA", description: "Counterweight Headway · Hooker No Filter", price: "$6" },
  { name: "House Wine — 6 oz", description: "Cab · Merlot · Chardonnay · Pinot Grigio · Riesling · Moscato · Prosecco", price: "$7" },
  { name: "House Wine — 9 oz", description: "Cab · Merlot · Chardonnay · Pinot Grigio · Riesling · Moscato · Prosecco", price: "$12" },
  { name: "Tito's and Soda", price: "$8" },
  { name: "Tanqueray and Tonic", price: "$8" },
  { name: "Captain and Coke", price: "$8" },
  { name: "Margarita on the Rocks", description: "Add a flavor +$2 — black raspberry · blood orange · peach", price: "$8" },
];

export default function MenuPage() {
  const [active, setActive] = useState("first-plates");
  const section = MENU.find((s) => s.id === active)!;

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
                  : s.id === "happy-hour"
                  ? "border-transparent text-[#8A7E72] hover:text-[#E8B84B]"
                  : "border-transparent text-[#8A7E72] hover:text-[#F5F0E8]"
              }`}
            >
              {s.id === "happy-hour" ? "★ Happy Hour" : s.label}
            </button>
          ))}
        </div>

        {/* Happy Hour special section */}
        {active === "happy-hour" ? (
          <div>
            {/* Banner */}
            <div className="border border-[#C8973A]/40 p-8 mb-10 text-center">
              <p
                style={{ fontFamily: "var(--font-display)" }}
                className="text-3xl md:text-4xl font-light text-[#F5F0E8] mb-2"
              >
                Every Hour Is Happy Hour
              </p>
              <p className="text-[#C8973A] text-sm tracking-wide mb-1">
                Tuesday – Friday · 3:00 PM – 7:00 PM
              </p>
              <p className="text-[#8A7E72] text-xs tracking-widest uppercase">
                Bar &amp; Patio Only · 140 Huyshope Ave
              </p>
              <p className="text-[#4A4038] text-xs mt-2">
                Not available for private events or takeout
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Shareables */}
              <div>
                <h2
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-2xl text-[#F5F0E8] mb-6 pb-3 border-b border-[#2E2820]"
                >
                  Shareables
                </h2>
                <div className="space-y-4">
                  {HAPPY_HOUR_SHAREABLES.map((item) => (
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

              {/* Beverages */}
              <div>
                <h2
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-2xl text-[#F5F0E8] mb-6 pb-3 border-b border-[#2E2820]"
                >
                  Beverages
                </h2>
                <div className="space-y-4">
                  {HAPPY_HOUR_BEVERAGES.map((item) => (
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
            </div>
          </div>
        ) : (
          <>
            {/* Regular menu grid */}
            <div className="grid sm:grid-cols-2 gap-px bg-[#2E2820] overflow-hidden">
              {section.items.map((item) => (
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
            {section.footer && (
              <p className="mt-4 text-center text-sm text-[#8A7E72] italic">
                {section.footer}
              </p>
            )}

            {/* Salad additions */}
            {section.extras && (
              <div className="mt-10 p-6 border border-[#2E2820]">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C8973A] mb-4">
                  Additions to Your Salad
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
