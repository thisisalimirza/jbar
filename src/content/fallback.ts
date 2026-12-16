// The content the site launched with. Used whenever Sanity is empty or can't be reached,
// so the site never breaks. Also the source of the first Sanity seed.
import type { EventView, Fallback, HoursView, MenuSectionView, PhotoView, SettingsView } from "@brask/site-editor";

const WP = "https://jbaratcolt.com/wp-content/uploads/2025/09/";

export const FALLBACK_SETTINGS: SettingsView = {
  contactEmail: "Kris@JBaratColt.com",
  phone: "",
  facebookUrl: "https://www.facebook.com/JRestaurantBar/",
  instagramUrl: "https://www.instagram.com/jrestaurantbar",
  images: {
    heroImage: WP + "0373.jpg",
    jbarImage: WP + "0049.jpg",
    domeImage: WP + "0253.jpg",
    cateringImage: WP + "0173.jpg",
    privateRoomImage: WP + "0043.jpg",
    domeEventImage: WP + "0173.jpg",
  },
  imageLists: {
    foodImages: [
      { src: WP + "0134.jpg", alt: "Plated fish dish" },
      { src: WP + "0334.jpg", alt: "Craft cocktail" },
      { src: WP + "0169.jpg", alt: "Fresh appetizer" },
      { src: WP + "0008.jpg", alt: "Pasta dish" },
    ],
  },
  testimonials: [
    {
      quote:
        "It was a pleasure meeting you. You are so nice. We had a fantastic time last night! The entire staff was wonderful, and the service was truly impeccable.",
      author: "Amy J.",
    },
    {
      quote: "Thank you so much Kris! Everyone had a great time and I definitely see us going back.",
      author: "Melissa L.",
    },
  ],
};

export const FALLBACK_HOURS: Record<string, HoursView> = {
  jbar: {
    summary: "Tue – Fri 11am – 9pm · Sat 3 – 9pm",
    lines: ["Tue – Fri · 11am – 9pm", "Saturday · 3pm – 9pm", "Sun – Mon · Closed"],
  },
  dome: { summary: "Event-based hours · Free parking", lines: ["Event-based hours"] },
};

// Times are Hartford local (EDT, UTC-4, in June 2026). All of these are now past.
export const FALLBACK_EVENTS: EventView[] = [
  {
    title: "Dueling Pianos",
    startsAt: "2026-06-05T19:00:00-04:00",
    endsAt: "2026-06-05T22:00:00-04:00",
    timeDetails: "Doors 5:00 pm · Show 7:00 pm – 10:00 pm",
    venue: "J Under the Dome",
    description:
      "Two talented pianists go head-to-head with your favorite songs. Request any song, sing along, and become part of the show. Dinner available with reservation.",
    price: "Tickets required",
    ticketUrl: "https://buytickets.at/junderthedome/2183736",
  },
  {
    title: "BINGO Night",
    startsAt: "2026-06-12T19:00:00-04:00",
    endsAt: "2026-06-12T21:00:00-04:00",
    timeDetails: "Doors 6:45 pm · Start 7:00 pm – 9:00 pm",
    venue: "J Under the Dome",
    description:
      "Benefiting Hartford Guardians Inc — proceeds support their annual toy drive. Includes event access, one drink, appetizers, and one BINGO card. Additional cards available.",
    price: "$40 advance / $45 at door",
    ticketUrl: "https://venmo.com/HartfordGuardiansInc",
  },
  {
    title: "Dueling Pianos",
    startsAt: "2026-06-26T19:00:00-04:00",
    endsAt: "2026-06-26T22:00:00-04:00",
    timeDetails: "Doors 5:00 pm · Show 7:00 pm – 10:00 pm",
    venue: "J Under the Dome",
    description:
      "Two talented pianists go head-to-head with your favorite songs. Request any song, sing along, and become part of the show. Dinner available with reservation.",
    price: "Tickets required",
    ticketUrl: "https://buytickets.at/junderthedome/2205438",
  },
];

export const FALLBACK_MENU: MenuSectionView[] = [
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
    extrasTitle: "Additions to Your Salad",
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
    isHappyHour: true,
    items: [],
    hhHeadline: "Every Hour Is Happy Hour",
    hhTimes: "Tuesday – Friday · 3:00 PM – 7:00 PM",
    hhWhere: "Bar & Patio Only · 140 Huyshope Ave",
    hhFinePrint: "Not available for private events or takeout",
    columns: [
      {
        title: "Shareables",
        items: [
          { name: "Cheese Board", description: "Artisanal cheeses, olives, crackers, grapes", price: "$12" },
          { name: "Meatballs", description: "Marinara, ricotta, focaccia bread", price: "$12" },
          { name: "Roasted Brussels Sprouts", description: "Bacon, goat cheese crumbles, balsamic", price: "$8" },
          { name: "Tacos (3)", description: "Beef, veggie, or chicken", price: "$12" },
          { name: "Buffalo Chicken Dip", description: "Crackers", price: "$8" },
          { name: "Spinach Artichoke Dip", description: "Pita bread", price: "$8" },
        ],
      },
      {
        title: "Beverages",
        items: [
          { name: "Drafts", description: "Angry Orchard · Mich Ultra · Sam Seasonal", price: "$4" },
          { name: "IPA", description: "Counterweight Headway · Hooker No Filter", price: "$6" },
          { name: "House Wine — 6 oz", description: "Cab · Merlot · Chardonnay · Pinot Grigio · Riesling · Moscato · Prosecco", price: "$7" },
          { name: "House Wine — 9 oz", description: "Cab · Merlot · Chardonnay · Pinot Grigio · Riesling · Moscato · Prosecco", price: "$12" },
          { name: "Tito's and Soda", price: "$8" },
          { name: "Tanqueray and Tonic", price: "$8" },
          { name: "Captain and Coke", price: "$8" },
          { name: "Margarita on the Rocks", description: "Add a flavor +$2 — black raspberry · blood orange · peach", price: "$8" },
        ],
      },
    ],
  },
];

export const FALLBACK_PHOTOS: PhotoView[] = [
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
].map((p) => ({ ...p, src: WP + p.src }));

export const FALLBACK: Fallback = {
  settings: FALLBACK_SETTINGS,
  hours: FALLBACK_HOURS,
  events: FALLBACK_EVENTS,
  menu: FALLBACK_MENU,
  photos: FALLBACK_PHOTOS,
};
