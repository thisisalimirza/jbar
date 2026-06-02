"use client";

import { useState } from "react";

type MenuItem = { name: string; description?: string; price: string };
type MenuSection = { id: string; label: string; items: MenuItem[] };

const MENU: MenuSection[] = [
  {
    id: "starters",
    label: "Starters",
    items: [
      { name: "Bruschetta", description: "Toasted ciabatta, heirloom tomato, basil, aged balsamic", price: "$12" },
      { name: "Shrimp Cocktail", description: "Chilled jumbo shrimp, house cocktail sauce, lemon", price: "$16" },
      { name: "Flatbread of the Day", description: "Ask your server for today's selection", price: "$14" },
      { name: "Charcuterie Board", description: "Cured meats, cheeses, house pickles, crostini", price: "$22" },
      { name: "Stuffed Mushrooms", description: "Cremini caps, sausage, herbs, parmesan crust", price: "$13" },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    items: [
      { name: "Pan-Seared Salmon", description: "Seasonal vegetable medley, lemon-caper beurre blanc", price: "$28" },
      { name: "Shrimp Pasta", description: "Linguine, jumbo shrimp, cherry tomatoes, white wine sauce", price: "$26" },
      { name: "Chicken Marsala", description: "Pan-roasted chicken breast, marsala mushroom sauce, roasted potatoes", price: "$24" },
      { name: "Ribeye Steak", description: "12 oz dry-aged, compound butter, fries or salad", price: "$42" },
      { name: "Mushroom Risotto", description: "Arborio, wild mushroom blend, truffle oil, parmesan", price: "$22" },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    items: [
      { name: "J Bar House Salad", description: "Mixed greens, shaved onion, cucumber, cherry tomato, vinaigrette", price: "$11" },
      { name: "Caesar Salad", description: "Romaine hearts, house caesar, shaved parmesan, croutons", price: "$13" },
      { name: "Soup of the Day", description: "Ask your server", price: "$9" },
    ],
  },
  {
    id: "cocktails",
    label: "Cocktails",
    items: [
      { name: "The Colt", description: "Bourbon, honey, lemon, thyme, aromatic bitters", price: "$14" },
      { name: "Dome Spritz", description: "Aperol, prosecco, fresh orange, splash of soda", price: "$13" },
      { name: "Hartford Mule", description: "Vodka, fresh lime, ginger beer, candied ginger", price: "$12" },
      { name: "Smoky Negroni", description: "Mezcal, Campari, sweet vermouth, orange peel", price: "$15" },
      { name: "Seasonal Sangria", description: "Red or white — ask your server", price: "$11" },
    ],
  },
  {
    id: "beer",
    label: "Beer & Wine",
    items: [
      { name: "Draft Beers", description: "Rotating local and regional selections", price: "$7–$9" },
      { name: "Bottled & Canned", description: "Domestic, imported, and craft options", price: "$6–$8" },
      { name: "House Red Wine", description: "Glass", price: "$10" },
      { name: "House White Wine", description: "Glass", price: "$10" },
      { name: "Sparkling Wine", description: "Glass", price: "$12" },
    ],
  },
  {
    id: "dessert",
    label: "Desserts",
    items: [
      { name: "Flourless Chocolate Cake", description: "Warm, powdered sugar, whipped cream", price: "$9" },
      { name: "Tiramisu", description: "Espresso, mascarpone, cocoa", price: "$9" },
      { name: "Dessert of the Day", description: "Ask your server", price: "MKT" },
    ],
  },
];

export default function MenuPage() {
  const [active, setActive] = useState("starters");
  const section = MENU.find((s) => s.id === active)!;

  return (
    <>
      <div className="pt-32 pb-16 bg-[#111009] border-b border-[#2E2820]">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#C8973A] mb-3">
            J Bar · Hartford
          </p>
          <h1
            style={{ fontFamily: "var(--font-display)" }}
            className="text-5xl md:text-6xl font-light text-[#F5F0E8] mb-4"
          >
            Our Menu
          </h1>
          <p className="text-[#8A7E72] max-w-lg">
            Fresh ingredients, honest flavors. Menu rotates seasonally — ask your server about daily specials.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16">
        <div className="flex flex-wrap gap-1 mb-16 border-b border-[#2E2820] pb-0">
          {MENU.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`px-5 py-3 text-xs tracking-[0.15em] uppercase transition-all border-b-2 -mb-px ${
                active === s.id
                  ? "border-[#C8973A] text-[#C8973A]"
                  : "border-transparent text-[#8A7E72] hover:text-[#F5F0E8]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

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
                </div>
                <span className="shrink-0 text-[#C8973A] font-medium text-sm">{item.price}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-[#4A4038] tracking-wide">
          Menu is representative. Items and prices subject to change. Please inform your server of any dietary restrictions.
        </p>
      </div>
    </>
  );
}
