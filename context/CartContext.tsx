"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CROPS, type CropItem } from "@/lib/mock-data";

export interface CartEntry {
  crop: CropItem;
  quantity: number;
}

interface CartContextValue {
  items: CartEntry[];
  wishlist: string[];
  truckPooling: boolean;
  setTruckPooling: (val: boolean) => void;
  addToCart: (crop: CropItem, qty?: number) => void;
  updateQuantity: (cropId: string, delta: number) => void;
  removeFromCart: (cropId: string) => void;
  toggleWishlist: (cropId: string) => void;
  totalItemsCount: number;
  subtotal: number;
  deliveryFee: number;
  deliveryDiscount: number;
  totalAmount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const INITIAL_CART: CartEntry[] = [
  { crop: CROPS[0], quantity: 10 }, // Organic Rice - 10 kg = ৳600
  { crop: CROPS[1], quantity: 5 },  // Fresh Tomato - 5 kg = ৳225
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartEntry[]>(INITIAL_CART);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [truckPooling, setTruckPooling] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedCart = localStorage.getItem("farmlink_cart");
        const savedWish = localStorage.getItem("farmlink_wishlist");
        const savedPool = localStorage.getItem("farmlink_pool");
        if (savedCart) {
          const parsed = JSON.parse(savedCart) as {
            id: string;
            quantity: number;
          }[];
          const restored = parsed
            .map((entry) => {
              const crop = CROPS.find((c) => c.id === entry.id);
              return crop ? { crop, quantity: entry.quantity } : null;
            })
            .filter((x): x is CartEntry => x !== null);
          if (restored.length > 0) setItems(restored);
        }
        if (savedWish) setWishlist(JSON.parse(savedWish));
        if (savedPool) setTruckPooling(savedPool === "true");
      } catch {
        // Ignore malformed localStorage
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        "farmlink_cart",
        JSON.stringify(items.map((i) => ({ id: i.crop.id, quantity: i.quantity })))
      );
      localStorage.setItem("farmlink_wishlist", JSON.stringify(wishlist));
      localStorage.setItem("farmlink_pool", String(truckPooling));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, wishlist, truckPooling, hydrated]);

  const addToCart = (crop: CropItem, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.crop.id === crop.id);
      if (existing) {
        return prev.map((i) =>
          i.crop.id === crop.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { crop, quantity: qty }];
    });
  };

  const updateQuantity = (cropId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.crop.id === cropId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (cropId: string) => {
    setItems((prev) => prev.filter((i) => i.crop.id !== cropId));
  };

  const toggleWishlist = (cropId: string) => {
    setWishlist((prev) =>
      prev.includes(cropId)
        ? prev.filter((id) => id !== cropId)
        : [...prev, cropId]
    );
  };

  const totalItemsCount = items.length;
  const subtotal = items.reduce(
    (sum, item) => sum + item.crop.price * item.quantity,
    0
  );
  const standardDelivery = items.length > 0 ? 100 : 0;
  const deliveryDiscount = truckPooling && items.length > 0 ? 50 : 0;
  const deliveryFee = standardDelivery - deliveryDiscount;
  const totalAmount = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        items,
        wishlist,
        truckPooling,
        setTruckPooling,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleWishlist,
        totalItemsCount,
        subtotal,
        deliveryFee,
        deliveryDiscount,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
