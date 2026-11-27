import React, { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export const PRODUCTS = [
  {
    id: 1,
    name: "Kratos Carbon Pro",
    tag: "Max Energy Return",
    category: "Running",
    price: 79,
    rating: 4.9,
    reviews: 142,
    image: "/insole_carbon_pro.jpg",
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
    image: "/insole_cloud_recover.jpg",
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
    image: "/insole_all_day.jpg",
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
    image: "/insole_trail.jpg",
    description: "Ballistic puncture-resistant carbon plate shield for technical mountain trails and rugged terrain.",
  },
];

export function CartProvider({ children }) {
  const [cart, setCart] = useState([
    { ...PRODUCTS[0], quantity: 1, size: "10.5 US" },
  ]);
  const [wishlist, setWishlist] = useState([2]); // Product id 2 initially saved
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 2400);
  };

  const addToCart = (product, size = "10 US") => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, size }];
    });
    showToast(`Added ${product.name} to cart!`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast("Item removed from cart");
  };

  const clearCart = () => {
    setCart([]);
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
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
        toastMessage,
      }}
    >
      {children}
      {/* Global In-App Toast Notification */}
      {toastMessage && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-[#0F1035] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-all duration-200">
          <span>{toastMessage}</span>
        </div>
      )}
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
  toastMessage: "",
};

export function useCart() {
  const context = useContext(CartContext);
  return context || DEFAULT_CONTEXT;
}
