// The content the redesigned site launched with (main, 7f4ed67).
// Used whenever WordPress is unreachable or a field can't be read, so the site never breaks.

export type MenuItem = { name: string; description?: string; price: string; note?: string };
export type MenuSection = { id: string; label: string; items: MenuItem[]; footer?: string; extras?: MenuItem[] };
export type GalleryPhoto = { src: string; alt: string; category: string };

export type FallbackEventCard = {
  date: string;
  title: string;
  venue: string;
  address: string;
  time: string;
  description: string;
  price: string;
  tickets: string;
  featured: boolean;
};
export type FallbackHomeEvent = { date: string; day: string; title: string; venue: string; time: string; tickets: string };

export const FALLBACK_MENU: MenuSection[] = [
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

export const FALLBACK_HAPPY_HOUR_SHAREABLES: MenuItem[] = [
  { name: "Cheese Board", description: "Artisanal cheeses, olives, crackers, grapes", price: "$12" },
  { name: "Meatballs", description: "Marinara, ricotta, focaccia bread", price: "$12" },
  { name: "Roasted Brussels Sprouts", description: "Bacon, goat cheese crumbles, balsamic", price: "$8" },
  { name: "Tacos (3)", description: "Beef, veggie, or chicken", price: "$12" },
  { name: "Buffalo Chicken Dip", description: "Crackers", price: "$8" },
  { name: "Spinach Artichoke Dip", description: "Pita bread", price: "$8" },
];

export const FALLBACK_HAPPY_HOUR_BEVERAGES: MenuItem[] = [
  { name: "Drafts", description: "Angry Orchard · Mich Ultra · Sam Seasonal", price: "$4" },
  { name: "IPA", description: "Counterweight Headway · Hooker No Filter", price: "$6" },
  { name: "House Wine — 6 oz", description: "Cab · Merlot · Chardonnay · Pinot Grigio · Riesling · Moscato · Prosecco", price: "$7" },
  { name: "House Wine — 9 oz", description: "Cab · Merlot · Chardonnay · Pinot Grigio · Riesling · Moscato · Prosecco", price: "$12" },
  { name: "Tito's and Soda", price: "$8" },
  { name: "Tanqueray and Tonic", price: "$8" },
  { name: "Captain and Coke", price: "$8" },
  { name: "Margarita on the Rocks", description: "Add a flavor +$2 — black raspberry · blood orange · peach", price: "$8" },
];

export const FALLBACK_HAPPY_HOUR_BANNER = { title: "Every Hour Is Happy Hour", hours: "Tuesday – Friday · 3:00 PM – 7:00 PM" };

export const FALLBACK_GALLERY: GalleryPhoto[] = [
  { src: "0373.jpg", alt: "J Bar at Colt exterior — Hartford's historic Colt Complex", category: "venue" },
  { src: "0082.jpg", alt: "J Bar interior dining room", category: "venue" },
  { src: "0202.jpg", alt: "Our culinary team at work", category: "team" },
  { src: "0134.jpg", alt: "Beautifully plated fish dish", category: "food" },
  { src: "0169.jpg", alt: "Fresh appetizer plating", category: "food" },
  { src: "0334.jpg", alt: "Craft cocktail", category: "drinks" },
  { src: "0300.jpg", alt: "Guests enjoying the event space", category: "events" },
  { src: "0253.jpg", alt: "Live event at J Under the Dome", category: "events" },
  { src: "0173.jpg", alt: "Event atmosphere with crowd", category: "events" },
  { src: "0243.jpg", alt: "Food presentation", category: "food" },
  { src: "0234.jpg", alt: "Interior bar area", category: "venue" },
  { src: "0208.jpg", alt: "Guests at a J Bar event", category: "events" },
  { src: "0195.jpg", alt: "Signature cocktail", category: "drinks" },
  { src: "0180.jpg", alt: "Elegant food plating", category: "food" },
  { src: "0136.jpg", alt: "The Colt Building dome exterior", category: "venue" },
  { src: "0089.jpg", alt: "Concert night under the dome", category: "events" },
  { src: "0070.jpg", alt: "Dueling Pianos performance", category: "events" },
  { src: "0049.jpg", alt: "J Bar dining and bar area", category: "venue" },
  { src: "0043.jpg", alt: "Private room setup", category: "venue" },
  { src: "0008.jpg", alt: "Shrimp pasta dish", category: "food" },
];

export const GALLERY_BASE = "https://jbaratcolt.com/wp-content/uploads/2025/09/";

export const FALLBACK_EVENT_CARDS: FallbackEventCard[] = [
  {
    date: "Thursday, June 5, 2026",
    title: "Dueling Pianos",
    venue: "J Under the Dome",
    address: "1 Sequassen St, Hartford, CT",
    time: "Doors 5:00 pm · Show 7:00 pm – 10:00 pm",
    description:
      "Two talented pianists go head-to-head with your favorite songs. Request any song, sing along, and become part of the show. Dinner available with reservation.",
    price: "Tickets required",
    tickets: "https://buytickets.at/junderthedome/2183736",
    featured: true,
  },
  {
    date: "Thursday, June 12, 2026",
    title: "BINGO Night",
    venue: "J Under the Dome",
    address: "1 Sequassen St, Hartford, CT",
    time: "Doors 6:45 pm · Start 7:00 pm – 9:00 pm",
    description:
      "Benefiting Hartford Guardians Inc — proceeds support their annual toy drive. Includes event access, one drink, appetizers, and one BINGO card. Additional cards available.",
    price: "$40 advance / $45 at door",
    tickets: "https://venmo.com/HartfordGuardiansInc",
    featured: false,
  },
  {
    date: "Thursday, June 26, 2026",
    title: "Dueling Pianos",
    venue: "J Under the Dome",
    address: "1 Sequassen St, Hartford, CT",
    time: "Doors 5:00 pm · Show 7:00 pm – 10:00 pm",
    description:
      "Two talented pianists go head-to-head with your favorite songs. Request any song, sing along, and become part of the show. Dinner available with reservation.",
    price: "Tickets required",
    tickets: "https://buytickets.at/junderthedome/2205438",
    featured: false,
  },
];

export const FALLBACK_SAVE_THE_DATES: string[] = [
  "July 24, 2026 — Dueling Pianos",
  "August 28, 2026 — Dueling Pianos",
  "September 25, 2026 — Dueling Pianos",
  "October 30, 2026 — Dueling Pianos (Halloween)",
  "November 20, 2026 — Dueling Pianos",
  "December 12, 2026 — Dueling Pianos",
];

export const FALLBACK_HOME_EVENTS: FallbackHomeEvent[] = [
  {
    date: "Jun 5",
    day: "Thursday",
    title: "Dueling Pianos",
    venue: "J Under the Dome",
    time: "7:00 pm – 10:00 pm",
    tickets: "https://buytickets.at/junderthedome/2183736",
  },
  {
    date: "Jun 12",
    day: "Thursday",
    title: "BINGO Night",
    venue: "J Under the Dome",
    time: "7:00 pm – 9:00 pm",
    tickets: "https://venmo.com/HartfordGuardiansInc",
  },
  {
    date: "Jun 26",
    day: "Thursday",
    title: "Dueling Pianos",
    venue: "J Under the Dome",
    time: "7:00 pm – 10:00 pm",
    tickets: "https://buytickets.at/junderthedome/2205438",
  },
];

export const FALLBACK_HOURS = {
  footerLines: ["Tue – Fri · 11am – 9pm", "Saturday · 3pm – 9pm", "Sun – Mon · Closed"],
  homeLine: "Tue – Fri 11am – 9pm · Sat 3 – 9pm",
};
export const FALLBACK_DOME_HOURS = "Event-based hours";
