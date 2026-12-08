export interface CropItem {
  id: string;
  slug: string;
  name: string;
  bengaliName: string;
  category: "Grains & Rice" | "Vegetables" | "Fruits" | "Spices & Pulses";
  price: number;
  unit: string;
  defaultCartQty: number;
  grade: "Grade A" | "Grade B";
  aiConfidence: number;
  rating: number;
  reviewCount: number;
  image: string;
  farmerName: string;
  farmerVerified: boolean;
  district: string;
  harvestDate: string;
  availableQtyKg: number;
  minOrderKg: number;
  fairPriceMin: number;
  fairPriceMax: number;
  description: string;
  isPopular: boolean;
}

export interface MarketPriceRecord {
  id: string;
  cropName: string;
  bengaliName: string;
  category: string;
  district: string;
  wholesalePrice: number;
  retailPrice: number;
  unit: string;
  changePercent: number;
  updatedAt: string;
}

export interface PriceTrendPoint {
  month: string;
  rice: number;
  tomato: number;
  potato: number;
}

export const CROPS: CropItem[] = [
  {
    id: "crop-1",
    slug: "organic-rice",
    name: "Organic Rice",
    bengaliName: "অর্গানিক মিনিকেট চাল",
    category: "Grains & Rice",
    price: 60,
    unit: "kg",
    defaultCartQty: 10,
    grade: "Grade A",
    aiConfidence: 94,
    rating: 4.8,
    reviewCount: 128,
    image: "/images/crop-rice.jpg",
    farmerName: "Mohammad Karim",
    farmerVerified: true,
    district: "Bogura",
    harvestDate: "2026-12-01",
    availableQtyKg: 1200,
    minOrderKg: 5,
    fairPriceMin: 56,
    fairPriceMax: 65,
    description:
      "Naturally cultivated Miniket organic rice from Bogura paddies, sun-dried and stone-milled with zero chemical polish. AI-verified grain uniformity and moisture level.",
    isPopular: true,
  },
  {
    id: "crop-2",
    slug: "fresh-tomato",
    name: "Fresh Tomato",
    bengaliName: "তাজা টমেটো",
    category: "Vegetables",
    price: 45,
    unit: "kg",
    defaultCartQty: 5,
    grade: "Grade A",
    aiConfidence: 96,
    rating: 4.7,
    reviewCount: 95,
    image: "/images/crop-tomato.jpg",
    farmerName: "Abdul Jabbar",
    farmerVerified: true,
    district: "Rajshahi",
    harvestDate: "2026-12-06",
    availableQtyKg: 650,
    minOrderKg: 2,
    fairPriceMin: 40,
    fairPriceMax: 52,
    description:
      "Vine-ripened red tomatoes harvested at dawn in Rajshahi. Firm skin, rich natural sweetness, and packed in ventilated crates for freshness.",
    isPopular: true,
  },
  {
    id: "crop-3",
    slug: "spinach",
    name: "Spinach",
    bengaliName: "তাজা পালং শাক",
    category: "Vegetables",
    price: 20,
    unit: "Bunch",
    defaultCartQty: 2,
    grade: "Grade A",
    aiConfidence: 93,
    rating: 4.9,
    reviewCount: 110,
    image: "/images/crop-spinach.jpg",
    farmerName: "Amena Begum",
    farmerVerified: true,
    district: "Manikganj",
    harvestDate: "2026-12-07",
    availableQtyKg: 400,
    minOrderKg: 2,
    fairPriceMin: 18,
    fairPriceMax: 25,
    description:
      "Crisp, dark-green pesticide-free winter spinach bunches picked fresh every morning near Dhaka for same-day delivery.",
    isPopular: true,
  },
  {
    id: "crop-4",
    slug: "potato",
    name: "Potato",
    bengaliName: "দেশি আলু",
    category: "Vegetables",
    price: 30,
    unit: "kg",
    defaultCartQty: 5,
    grade: "Grade A",
    aiConfidence: 95,
    rating: 4.6,
    reviewCount: 85,
    image: "/images/crop-potato.jpg",
    farmerName: "Rafiqul Islam",
    farmerVerified: true,
    district: "Munshiganj",
    harvestDate: "2026-11-28",
    availableQtyKg: 2400,
    minOrderKg: 5,
    fairPriceMin: 28,
    fairPriceMax: 34,
    description:
      "Clean, graded Munshiganj Diamant potatoes with low moisture and smooth golden skin—ideal for households, restaurants, and bulk buyers.",
    isPopular: true,
  },
  {
    id: "crop-5",
    slug: "deshi-red-onion",
    name: "Deshi Red Onion",
    bengaliName: "দেশি লাল পেঁয়াজ",
    category: "Spices & Pulses",
    price: 75,
    unit: "kg",
    defaultCartQty: 5,
    grade: "Grade A",
    aiConfidence: 92,
    rating: 4.8,
    reviewCount: 74,
    image: "/images/crop-onion.jpg",
    farmerName: "Shafiqul Alam",
    farmerVerified: true,
    district: "Pabna",
    harvestDate: "2026-11-25",
    availableQtyKg: 1500,
    minOrderKg: 5,
    fairPriceMin: 70,
    fairPriceMax: 85,
    description:
      "Aromatic Pabna Deshi red onions cured naturally in dry barns for long shelf life and rich culinary flavor.",
    isPopular: false,
  },
  {
    id: "crop-6",
    slug: "bogura-green-chili",
    name: "Bogura Green Chili",
    bengaliName: "বগুড়ার কাঁচা মরিচ",
    category: "Spices & Pulses",
    price: 120,
    unit: "kg",
    defaultCartQty: 2,
    grade: "Grade A",
    aiConfidence: 91,
    rating: 4.7,
    reviewCount: 62,
    image: "/images/crop-chili.jpg",
    farmerName: "Nurul Huda",
    farmerVerified: true,
    district: "Bogura",
    harvestDate: "2026-12-07",
    availableQtyKg: 320,
    minOrderKg: 1,
    fairPriceMin: 110,
    fairPriceMax: 135,
    description:
      "Freshly hand-picked Bogura green chilies with vibrant color, crisp snap, and balanced heat.",
    isPopular: false,
  },
  {
    id: "crop-7",
    slug: "rajshahi-mango",
    name: "Rajshahi Himsagar Mango",
    bengaliName: "রাজশাহীর হিমসাগর আম",
    category: "Fruits",
    price: 110,
    unit: "kg",
    defaultCartQty: 5,
    grade: "Grade A",
    aiConfidence: 97,
    rating: 4.9,
    reviewCount: 204,
    image: "/images/crop-mango.jpg",
    farmerName: "Tariqul Islam",
    farmerVerified: true,
    district: "Rajshahi",
    harvestDate: "2026-12-04",
    availableQtyKg: 800,
    minOrderKg: 3,
    fairPriceMin: 100,
    fairPriceMax: 125,
    description:
      "Carbide-free, tree-ripened Rajshahi Himsagar mangoes sorted by AI optical grading for sweetness and zero bruising.",
    isPopular: false,
  },
  {
    id: "crop-8",
    slug: "aromatic-chinigura-rice",
    name: "Chinigura Aromatic Rice",
    bengaliName: "চিনিগুঁড়া সুগন্ধি চাল",
    category: "Grains & Rice",
    price: 135,
    unit: "kg",
    defaultCartQty: 5,
    grade: "Grade B",
    aiConfidence: 89,
    rating: 4.6,
    reviewCount: 53,
    image: "/images/crop-rice.jpg",
    farmerName: "Kamrul Hasan",
    farmerVerified: false,
    district: "Dinajpur",
    harvestDate: "2026-11-30",
    availableQtyKg: 950,
    minOrderKg: 5,
    fairPriceMin: 128,
    fairPriceMax: 145,
    description:
      "Traditional Dinajpur Chinigura aromatic rice prized for polao, payesh, and festive dishes.",
    isPopular: false,
  },
];

export const MARKET_PRICES: MarketPriceRecord[] = [
  {
    id: "mp-1",
    cropName: "Organic Miniket Rice",
    bengaliName: "মিনিকেট চাল",
    category: "Grains & Rice",
    district: "Dhaka (Karwan Bazar)",
    wholesalePrice: 58,
    retailPrice: 64,
    unit: "kg",
    changePercent: 3.5,
    updatedAt: "Today, 08:30 AM",
  },
  {
    id: "mp-2",
    cropName: "Fresh Tomato",
    bengaliName: "টমেটো",
    category: "Vegetables",
    district: "Rajshahi Mandi",
    wholesalePrice: 42,
    retailPrice: 48,
    unit: "kg",
    changePercent: -2.1,
    updatedAt: "Today, 08:15 AM",
  },
  {
    id: "mp-3",
    cropName: "Potato (Diamant)",
    bengaliName: "আলু",
    category: "Vegetables",
    district: "Munshiganj Cold Storage",
    wholesalePrice: 28,
    retailPrice: 32,
    unit: "kg",
    changePercent: 1.4,
    updatedAt: "Today, 07:45 AM",
  },
  {
    id: "mp-4",
    cropName: "Spinach (Palong)",
    bengaliName: "পালং শাক",
    category: "Vegetables",
    district: "Dhaka (Jatrabari)",
    wholesalePrice: 18,
    retailPrice: 22,
    unit: "Bunch",
    changePercent: 0.0,
    updatedAt: "Today, 07:30 AM",
  },
  {
    id: "mp-5",
    cropName: "Deshi Red Onion",
    bengaliName: "দেশি পেঁয়াজ",
    category: "Spices & Pulses",
    district: "Pabna Haat",
    wholesalePrice: 72,
    retailPrice: 80,
    unit: "kg",
    changePercent: 4.8,
    updatedAt: "Today, 08:00 AM",
  },
  {
    id: "mp-6",
    cropName: "Green Chili",
    bengaliName: "কাঁচা মরিচ",
    category: "Spices & Pulses",
    district: "Bogura Mahasthangar",
    wholesalePrice: 112,
    retailPrice: 125,
    unit: "kg",
    changePercent: -3.4,
    updatedAt: "Today, 08:10 AM",
  },
  {
    id: "mp-7",
    cropName: "Chinigura Rice",
    bengaliName: "চিনিগুঁড়া চাল",
    category: "Grains & Rice",
    district: "Dinajpur",
    wholesalePrice: 128,
    retailPrice: 138,
    unit: "kg",
    changePercent: 2.2,
    updatedAt: "Today, 07:50 AM",
  },
];

export const MARKET_PRICE_TREND: PriceTrendPoint[] = [
  { month: "Jan", rice: 52, tomato: 34, potato: 24 },
  { month: "Feb", rice: 54, tomato: 38, potato: 25 },
  { month: "Mar", rice: 53, tomato: 35, potato: 26 },
  { month: "Apr", rice: 55, tomato: 40, potato: 27 },
  { month: "May", rice: 57, tomato: 42, potato: 28 },
  { month: "Jun", rice: 56, tomato: 39, potato: 29 },
  { month: "Jul", rice: 58, tomato: 44, potato: 30 },
  { month: "Aug", rice: 60, tomato: 47, potato: 31 },
  { month: "Sep", rice: 59, tomato: 45, potato: 30 },
  { month: "Oct", rice: 58, tomato: 43, potato: 29 },
  { month: "Nov", rice: 61, tomato: 46, potato: 30 },
  { month: "Dec", rice: 63, tomato: 49, potato: 31 },
];
