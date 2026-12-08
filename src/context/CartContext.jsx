import React, { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext(null);
const AVAILABLE_SIZES = ["6", "7", "8", "9", "10", "10.5", "11", "12"];

export const PRODUCTS = [
  {
    id: 1,
    name: "Kratos Carbon Pro",
    tag: "Max Energy Return",
    category: "Running",
    price: 79,
    rating: 4.9,
    reviews: 142,
    sizes: AVAILABLE_SIZES,
    image: "/loginpage.jpg",
    description: "Aerospace-grade full carbon fiber plate engineered for maximum energy return and PR breakthroughs.",
  },
  {
    id: 2,
    name: "Kratos Aero Lite",
    tag: "Daily Speed & Cushion",
    category: "Running",
    price: 59,
    rating: 4.8,
    reviews: 98,
    sizes: AVAILABLE_SIZES,
    image: "/insole_aero_lite.jpg",
    description: "Ultra-lightweight composite blend designed for daily training miles and responsive shock absorption.",
  },
  {
    id: 3,
    name: "Kratos Court Grip",
    tag: "Lateral Stability",
    category: "Court & Turf",
    price: 69,
    rating: 4.9,
    reviews: 76,
    sizes: AVAILABLE_SIZES,
    image: "/insole_court_grip.jpg",
    description: "Reinforced torsional shank designed for intense lateral cuts in basketball, tennis, and pickleball.",
  },
  {
    id: 4,
    name: "Kratos Cloud Recover",
    tag: "Post-Run Relief",
    category: "Recovery",
    price: 49,
    rating: 4.7,
    reviews: 115,
    sizes: AVAILABLE_SIZES,
    image: "/insole_carbon_pro.jpg",
    description: "High-density memory foam with anatomical arch contouring to ease plantar fasciitis and fatigued arches.",
  },
  {
    id: 5,
    name: "Kratos All-Day Flex",
    tag: "Everyday Support",
    category: "Everyday",
    price: 54,
    rating: 4.8,
    reviews: 64,
    sizes: AVAILABLE_SIZES,
    image: "/loginpage.jpg",
    description: "Low-profile orthotic support engineered to slip into any casual sneakers, work boots, or dress shoes.",
  },
  {
    id: 6,
    name: "Kratos Trail Armor",
    tag: "Rock Plate Shield",
    category: "Running",
    price: 74,
    rating: 4.9,
    reviews: 52,
    sizes: AVAILABLE_SIZES,
    image: "/loginpage.jpg",
    description: "Ballistic puncture-resistant carbon plate shield for technical mountain trails and rugged terrain.",
  },
];

export function CartProvider({ children }) {
  const [cart, setCart] = useState([
    { ...PRODUCTS[0], quantity: 1, size: "10.5 US" },
  ]);
  const [wishlist, setWishlist] = useState([2]); // Product id 2 initially saved

  const showToast = (msg) => {
    toast(msg, { duration: 2600 });
  };

  const addToCart = (product, size = "10 US") => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, size }];
    });
    showToast(`Added ${product.name} to cart!`);
  };

  const removeFromCart = (id, size) => {
    setCart((prev) =>
      prev.filter(
        (item) => item.id !== id || (size != null && item.size !== size)
      )
    );
    showToast("Item removed from cart");
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateQuantity = (id, delta, size) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id && (size == null || item.size === size)) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      if (prev.includes(id)) {
        showToast("Removed from wishlist");
        return prev.filter((item) => item !== id);
      } else {
        showToast("Added to wishlist ❤️");
        return [...prev, id];
      }
    });
  };

  const isInWishlist = (id) => wishlist.includes(id);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        products: PRODUCTS,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

const DEFAULT_CONTEXT = {
  products: PRODUCTS,
  cart: [],
  cartCount: 0,
  cartSubtotal: 0,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  wishlist: [],
  toggleWishlist: () => {},
  isInWishlist: () => false,
  showToast: () => {},
};

export function useCart() {
  const context = useContext(CartContext);
  return context || DEFAULT_CONTEXT;
}
