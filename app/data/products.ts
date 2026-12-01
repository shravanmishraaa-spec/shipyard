
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  image: string; // e.g. "/products/wave-runner.jpg"
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    image: "/products/wave-runner.jpg",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    image: "/products/pulse-buds.jpg",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "nova-watch",
    image: "/products/nova-watch.jpg",
    name: "Nova Watch",
    tagline: "Smart tracking for everyday performance.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#45b89c",
    description: "A smartwatch with fitness tracking and a bright display.",
    specs: ["Heart rate tracking", "AMOLED display", "7-day battery", "Water resistant"],
  },
  {
    id: "pixel-dock",
    image: "/products/pixel-dock.jpg",
    name: "Pixel Dock",
    tagline: "Keep your workspace connected.",
    price: 59,
    category: "Gadgets",
    emoji: "🔌",
    accent: "#e9a23b",
    description: "A compact USB-C hub for your everyday devices.",
    specs: ["USB-C connection", "HDMI output", "Three USB ports", "Compact design"],
  },
  {
    id: "cloud-step",
    image:"/products/cloud-step.jpg",
    name: "Cloud Step",
    tagline: "Comfort designed for every journey.",
    price: 149,
    category: "Sneakers",
    emoji: "👟",
    accent: "#e58b9b",
    description: "Lightweight sneakers designed for all-day comfort.",
    specs: ["Mesh upper", "Cushioned sole", "Lightweight", "Flexible design"],
  },
  {
    id: "echo-mini",
    image:"/products/echo-mini.jpg",
    name: "Echo Mini",
    tagline: "Big sound in a small package.",
    price: 79,
    category: "Audio",
    emoji: "🔊",
    accent: "#9278cf",
    description: "A portable wireless speaker with clear sound.",
    specs: ["Bluetooth", "12-hour battery", "USB-C charging", "Portable design"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
export interface Review {
  author: string;
  rating: number;
  text: string;
}

// Sample reviews, generated from the product id.
export function getReviews(id: string): Review[] {
  const seed = [...id].reduce((n, c) => n + c.charCodeAt(0), 0);
  const authors = ["Aarav", "Meera", "Jordan", "Sam", "Priya", "Lee", "Noor", "Kai"];
  const texts = [
    "Exactly what I hoped for. Great build quality.",
    "Better than the photos. Would buy again.",
    "Solid value for the price, arrived fast.",
    "Used it daily for a month and no complaints.",
    "Good, though I wish it came in more colors.",
    "A gift for a friend and they loved it.",
  ];
  return Array.from({ length: 6 }, (_, i) => ({
    author: authors[(seed + i * 3) % authors.length],
    rating: 3 + ((seed + i) % 3),
    text: texts[(seed + i * 5) % texts.length],
  }));
}
