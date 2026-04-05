import phantomX1 from '@/assets/product-phantom-x1.jpg';
import vortexPro from '@/assets/product-vortex-pro.jpg';
import nexusLens from '@/assets/product-nexus-lens.jpg';
import pulseBand from '@/assets/product-pulse-band.jpg';
import echoDock from '@/assets/product-echo-dock.jpg';
import strikerPad from '@/assets/product-striker-pad.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  badge?: string;
  rating?: number;
  reviews?: number;
  specs?: Record<string, string>;
  storeId: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const categories = ["Semua", "Audio", "Periferal", "Wearables", "Aksesoris"] as const;

export const products: Product[] = [
  {
    id: "1",
    name: "PHANTOM X1",
    price: 4499000,
    description: "Next-gen wireless headphones with neural noise cancellation and holographic audio projection. Engineered for immersive audio experiences.",
    image: phantomX1,
    category: "Audio",
    badge: "NEW",
    rating: 4.8,
    reviews: 124,
    specs: {
      "Battery Life": "Up to 40 hours",
      "Connectivity": "Bluetooth 5.3, Neural Link",
      "Weight": "250g",
      "Noise Cancellation": "Active Neural Filter"
    },
    storeId: "store-001"
  },
  {
    id: "2",
    name: "VORTEX PRO",
    price: 2999000,
    description: "Ultra-responsive mechanical keyboard with per-key RGB and magnetic switches. Customizable actuation points for ultimate precision.",
    image: vortexPro,
    category: "Periferal",
    badge: "HOT",
    rating: 4.9,
    reviews: 312,
    specs: {
      "Switches": "Magnetic Hall-Effect",
      "Actuation": "0.1mm - 4.0mm adjustable",
      "Polling Rate": "8000Hz",
      "Material": "Aerospace-grade Aluminum"
    },
    storeId: "store-002"
  },
  {
    id: "3",
    name: "NEXUS LENS",
    price: 6749000,
    description: "AR-enabled smart glasses with real-time translation and immersive display. The ultimate companion for navigating urban environments.",
    image: nexusLens,
    category: "Wearables",
    rating: 4.6,
    reviews: 89,
    specs: {
      "Display": "Micro-OLED, 120Hz",
      "Field of View": "52 degrees",
      "Battery Life": "Day-long (Mixed usage)",
      "OS": "NeoOS 2.0"
    },
    storeId: "store-003"
  },
  {
    id: "4",
    name: "PULSE BAND",
    price: 2249000,
    description: "Biometric smartwatch with health monitoring and neural feedback system. Track your vitals directly through your neural net.",
    image: pulseBand,
    category: "Wearables",
    badge: "SALE",
    rating: 4.7,
    reviews: 201,
    specs: {
      "Sensors": "Optical HR, Neural Interface",
      "Water Resistance": "10 ATM",
      "Battery Life": "Up to 14 days",
      "Compatibility": "iOS, Android, NeoOS"
    },
    storeId: "store-001"
  },
  {
    id: "5",
    name: "ECHO DOCK",
    price: 5249000,
    description: "Wireless charging station with integrated speakers and ambient lighting. Centralize your tech sphere with elegant power delivery.",
    image: echoDock,
    category: "Aksesoris",
    rating: 4.5,
    reviews: 56,
    specs: {
      "Power Output": "Up to 65W total",
      "Ports": "2x Wireless pads, 2x USB-C",
      "Audio": "Omnidirectional spatial speaker",
      "Lighting": "Aura Sync RGB"
    },
    storeId: "store-003"
  },
  {
    id: "6",
    name: "STRIKER PAD",
    price: 1349000,
    description: "Premium gaming mousepad with built-in wireless charging and edge lighting. Seamless glide with integrated power for your mouse.",
    image: strikerPad,
    category: "Periferal",
    rating: 4.8,
    reviews: 145,
    specs: {
      "Surface": "Micro-textured glass fiber",
      "Charging": "Qi-certified wireless (15W)",
      "Dimensions": "900mm x 400mm",
      "Lighting": "3-zone Dynamic RGB"
    },
    storeId: "store-002"
  },
  {
    id: "7",
    name: "AURA HEADPHONES",
    price: 5249000,
    description: "Premium over-ear headphones with high-fidelity studio sound and adaptive noise cancellation. Perfect for audiophiles and creators.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    badge: "BEST SELLER",
    rating: 4.9,
    reviews: 512,
    specs: {
      "Battery Life": "Up to 50 hours",
      "Drivers": "50mm Beryllium",
      "Connectivity": "Bluetooth 5.4, 3.5mm Jack",
      "Weight": "285g"
    },
    storeId: "store-001"
  },
  {
    id: "8",
    name: "STUDIO MIC PRO",
    price: 1949000,
    description: "Professional condenser microphone with crisp vocal capture and zero latency monitoring. Ideal for streaming and podcasting.",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    rating: 4.7,
    reviews: 184,
    specs: {
      "Polar Pattern": "Cardioid",
      "Sample Rate": "192kHz/24-bit",
      "Connectivity": "USB-C",
      "Accessories": "Pop filter, Shock mount"
    },
    storeId: "store-002"
  },
  {
    id: "9",
    name: "STEALTH MOUSE",
    price: 1349000,
    description: "Ultra-lightweight wireless gaming mouse with optical switches and extreme precision sensor. Designed for competitive esports.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
    category: "Periferal",
    badge: "SALE",
    rating: 4.8,
    reviews: 320,
    specs: {
      "Sensor": "30,000 DPI Optical",
      "Weight": "55g",
      "Battery Life": "Up to 80 hours",
      "Switches": "Optical (90M clicks)"
    },
    storeId: "store-001"
  },
  {
    id: "10",
    name: "ORION SMART CHRONO",
    price: 3749000,
    description: "Elegant titanium smartwatch featuring seamless fitness tracking, heart monitoring, and gorgeous edge-to-edge AMOLED display.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
    category: "Wearables",
    rating: 4.6,
    reviews: 156,
    specs: {
      "Screen": "1.4-inch AMOLED",
      "Material": "Titanium case, Sapphire glass",
      "Water Resistance": "IP68 / 5 ATM",
      "Sensors": "ECG, SpO2, Heart Rate"
    },
    storeId: "store-003"
  },
  {
    id: "11",
    name: "APEX PRIME LENS",
    price: 13499000,
    description: "Professional-grade 50mm f/1.2 prime lens for mirrorless cameras. Delivers breathtaking bokeh and razor-sharp focus.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    category: "Aksesoris",
    badge: "NEW",
    rating: 5.0,
    reviews: 42,
    specs: {
      "Focal Length": "50mm",
      "Maximum Aperture": "f/1.2",
      "Mount": "Universal Mirrorless Mount",
      "Weight": "750g"
    },
    storeId: "store-003"
  },
  {
    id: "12",
    name: "SONIC BOOM BOX",
    price: 2399000,
    description: "Rugged, portable Bluetooth speaker delivering massive bass and 360-degree spatial sound. Built for the outdoors.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
    category: "Audio",
    rating: 4.7,
    reviews: 218,
    specs: {
      "Output Power": "40W RMS",
      "Battery Life": "Up to 24 hours",
      "Durability": "IP67 Water & Dustproof",
      "Connectivity": "Bluetooth 5.3"
    },
    storeId: "store-002"
  },
  {
    id: "13",
    name: "ZEN BUDS PRO",
    price: 2699000,
    description: "True wireless earbuds with adaptive transparency mode and studio-quality EQ. Comes with a sleek wireless charging case.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
    category: "Wearables",
    badge: "HOT",
    rating: 4.8,
    reviews: 435,
    specs: {
      "Battery Life": "8 hours (32 hours with case)",
      "Charging": "USB-C, Qi Wireless",
      "Water Resistance": "IPX4",
      "Microphones": "6x Beamforming mics"
    },
    storeId: "store-001"
  },
  {
    id: "14",
    name: "CHERRY MX BOARD",
    price: 2249000,
    description: "Minimalist mechanical keyboard utilizing premium tactile switches for the absolute best typing and coding experience.",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
    category: "Periferal",
    rating: 4.9,
    reviews: 275,
    specs: {
      "Layout": "75% Compact",
      "Switches": "Cherry MX Brown",
      "Keycaps": "PBT Double-shot",
      "Connectivity": "Wired (Detachable USB-C)"
    },
    storeId: "store-002"
  },
  {
    id: "15",
    name: "NEONYX ULTRAPORT",
    price: 749000,
    description: "7-in-1 Aluminum USB-C Hub. Expand your laptop's capabilities with additional 4K HDMI, USB-A, and SD Card slots.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    category: "Aksesoris",
    rating: 4.5,
    reviews: 112,
    specs: {
      "Input": "USB-C",
      "Ports": "HDMI, 2x USB 3.0, USB-C PD, SD, TF",
      "Max Resolution": "4K @ 60Hz",
      "Material": "Anodized Aluminum"
    },
    storeId: "store-001"
  }
];
