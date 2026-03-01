"use client";

import { createContext, useContext, useReducer, useEffect, useRef, useState, useCallback } from "react";
import { CartItem, CartState } from "@/types";
import { PROMO_CODES } from "@/lib/constants";

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: { productId: string; size: string; color: string } }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; size: string; color: string; quantity: number } }
  | { type: "APPLY_PROMO"; payload: string }
  | { type: "REMOVE_PROMO" }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartState };

const initialState: CartState = {
  items: [],
  promoCode: null,
  promoDiscount: 0,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        (item) =>
          item.productId === action.payload.productId &&
          item.size === action.payload.size &&
          item.color === action.payload.color
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.productId === existing.productId &&
            item.size === existing.size &&
            item.color === existing.color
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    }
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            !(
              item.productId === action.payload.productId &&
              item.size === action.payload.size &&
              item.color === action.payload.color
            )
        ),
      };
    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.productId === action.payload.productId &&
          item.size === action.payload.size &&
          item.color === action.payload.color
            ? { ...item, quantity: Math.max(1, action.payload.quantity) }
            : item
        ),
      };
    case "APPLY_PROMO": {
      const code = action.payload.toUpperCase();
      const discount = PROMO_CODES[code];
      if (discount) {
        return { ...state, promoCode: code, promoDiscount: discount };
      }
      return state;
    }
    case "REMOVE_PROMO":
      return { ...state, promoCode: null, promoDiscount: 0 };
    case "CLEAR_CART":
      return initialState;
    case "LOAD_CART":
      return action.payload;
    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  toggleDrawer: () => void;
  closeDrawer: () => void;
  subtotal: number;
  total: number;
  discount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const hydrated = useRef(false);

  // Load cart from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("noire-cart");
    if (saved) {
      try {
        dispatch({ type: "LOAD_CART", payload: JSON.parse(saved) });
      } catch {
        // ignore corrupt data
      }
    }
    hydrated.current = true;
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (hydrated.current) {
      localStorage.setItem("noire-cart", JSON.stringify(state));
    }
  }, [state]);

  const addItem = useCallback((item: CartItem) => {
    dispatch({ type: "ADD_ITEM", payload: item });
    setIsDrawerOpen(true);
  }, []);

  const removeItem = useCallback((productId: string, size: string, color: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { productId, size, color } });
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { productId, size, color, quantity } });
  }, []);

  const applyPromo = useCallback(
    (code: string): boolean => {
      const upper = code.toUpperCase();
      if (PROMO_CODES[upper]) {
        dispatch({ type: "APPLY_PROMO", payload: upper });
        return true;
      }
      return false;
    },
    []
  );

  const removePromo = useCallback(() => {
    dispatch({ type: "REMOVE_PROMO" });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: "CLEAR_CART" });
  }, []);

  const toggleDrawer = useCallback(() => {
    setIsDrawerOpen((prev) => !prev);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const subtotal = state.items.reduce(
    (sum, item) => sum + (item.salePrice ?? item.price) * item.quantity,
    0
  );

  const discount = subtotal * state.promoDiscount;
  const total = subtotal - discount;

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        applyPromo,
        removePromo,
        clearCart,
        isDrawerOpen,
        toggleDrawer,
        closeDrawer,
        subtotal,
        total,
        discount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
