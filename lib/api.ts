import {
  CROPS,
  MARKET_PRICES,
  type CropItem,
  type MarketPriceRecord,
} from "./mock-data";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

function getAuthHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("farmlink_token");
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }
  return headers;
}

interface ApiCrop {
  id: string;
  slug: string;
  name: string;
  bengaliName: string;
  category: string;
  price: number;
  unit: string;
  grade: "GRADE_A" | "GRADE_B" | "GRADE_C";
  aiConfidence: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  district: string;
  harvestDate: string;
  availableQtyKg: number;
  minOrderKg: number;
  fairPriceMin: number;
  fairPriceMax: number;
  description: string;
  isPopular: boolean;
  farmer?: {
    name: string;
    isVerified: boolean;
  };
}

function mapApiCrop(c: ApiCrop): CropItem {
  return {
    id: c.id,
    slug: c.slug,
    name: c.name,
    bengaliName: c.bengaliName,
    category: (c.category as CropItem["category"]) || "Vegetables",
    price: c.price,
    unit: c.unit,
    defaultCartQty: c.minOrderKg || 1,
    grade: c.grade === "GRADE_A" ? "Grade A" : "Grade B",
    aiConfidence: c.aiConfidence,
    rating: c.rating,
    reviewCount: c.reviewCount,
    image: c.imageUrl,
    farmerName: c.farmer?.name || "Mohammad Karim",
    farmerVerified: c.farmer?.isVerified ?? true,
    district: c.district,
    harvestDate: c.harvestDate,
    availableQtyKg: c.availableQtyKg,
    minOrderKg: c.minOrderKg,
    fairPriceMin: c.fairPriceMin,
    fairPriceMax: c.fairPriceMax,
    description: c.description,
    isPopular: c.isPopular,
  };
}

export async function fetchCrops(): Promise<CropItem[]> {
  try {
    const res = await fetch(`${API_BASE}/crops`, { cache: "no-store" });
    if (!res.ok) return CROPS;
    const data = (await res.json()) as { crops?: ApiCrop[] };
    if (data.crops && data.crops.length > 0) {
      return data.crops.map(mapApiCrop);
    }
    return CROPS;
  } catch {
    return CROPS;
  }
}

export async function fetchMarketPrices(): Promise<MarketPriceRecord[]> {
  try {
    const res = await fetch(`${API_BASE}/market-prices`, { cache: "no-store" });
    if (!res.ok) return MARKET_PRICES;
    const data = (await res.json()) as {
      prices?: {
        id: string;
        cropName: string;
        bengaliName: string;
        category: string;
        district: string;
        wholesalePrice: number;
        retailPrice: number;
        unit: string;
        changePercent: number;
      }[];
    };
    if (data.prices && data.prices.length > 0) {
      return data.prices.map((p) => ({
        ...p,
        updatedAt: "Live DB",
      }));
    }
    return MARKET_PRICES;
  } catch {
    return MARKET_PRICES;
  }
}

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Login failed");
  }
  if (typeof window !== "undefined" && data.token) {
    localStorage.setItem("farmlink_token", data.token);
  }
  return data;
}

export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
  role: string;
  district: string;
}) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Registration failed");
  }
  if (typeof window !== "undefined" && data.token) {
    localStorage.setItem("farmlink_token", data.token);
  }
  return data;
}

export async function fetchProfile() {
  try {
    const res = await fetch(`${API_BASE}/profile`, {
      credentials: "include",
      headers: getAuthHeaders(),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.profile;
  } catch {
    return null;
  }
}

export async function updateProfilePreferences(payload: {
  bengaliVoiceMode?: boolean;
  harvestAlerts?: boolean;
  marketPriceSms?: boolean;
}) {
  const res = await fetch(`${API_BASE}/profile`, {
    method: "PATCH",
    credentials: "include",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.profile;
}

export async function placeOrder(payload: {
  items: { cropSlug: string; quantity: number }[];
  deliveryAddress: string;
  isTruckPooled: boolean;
  paymentMethod: "SSLCOMMERZ" | "BKASH" | "NAGAD" | "CARD";
}) {
  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    credentials: "include",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Order failed");
  }
  return data.order;
}

