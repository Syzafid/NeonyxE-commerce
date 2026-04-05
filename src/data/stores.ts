export interface Store {
  id: string;
  name: string;
  description: string;
  location: string;
  rating: number;
  joinDate: string;
  avatar: string;
}

export const stores: Store[] = [
  {
    id: "store-001",
    name: "NeonTech Official",
    description: "The premier source for top-of-the-line cybersecurity gear and neural interfaces.",
    location: "Jakarta, Indonesia",
    rating: 4.9,
    joinDate: "August 2024",
    avatar: "NT",
  },
  {
    id: "store-002",
    name: "CyberGear Nusantara",
    description: "Your trusted vendor for high-performance peripherals and daily cyber lifestyle needs.",
    location: "Bandung, Indonesia",
    rating: 4.6,
    joinDate: "January 2025",
    avatar: "CG",
  },
  {
    id: "store-003",
    name: "Apex Lens Co.",
    description: "Pioneering the next reality. We specialize in AR/VR and optical technological advancements.",
    location: "Surabaya, Indonesia",
    rating: 4.8,
    joinDate: "February 2026",
    avatar: "AL",
  }
];
