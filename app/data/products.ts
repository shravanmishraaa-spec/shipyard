
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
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
