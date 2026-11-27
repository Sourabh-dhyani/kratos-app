import React from "react";
import { ArrowLeft, Trash2, Plus, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BottomNavbar from "../components/BottomNavbar";

export default function Wishlist() {
  const navigate = useNavigate();
  const { products, wishlist, toggleWishlist, addToCart } = useCart();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-full bg-white font-sans text-[#0F1035] pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 w-full bg-white/95 backdrop-blur-md px-4 pt-3.5 md:pt-12 pb-3 border-b border-neutral-100 flex items-center justify-between shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-[#0F1035]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="text-base font-bold text-[#0F1035]">Saved Insoles</h1>
        <div className="w-9" />
      </header>

      <main className="px-4 pt-[68px] md:pt-[102px] space-y-4">
        {savedProducts.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <Heart className="h-10 w-10 mx-auto text-neutral-300" />
            <p className="text-sm font-semibold text-neutral-500">
              No saved insoles yet.
            </p>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="inline-flex rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-md"
            >
              Explore Gear
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {savedProducts.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-xl object-cover border border-neutral-200"
                />
                <div className="flex-1">
                  <h2 className="text-sm font-bold text-[#0F1035]">
                    {item.name}
                  </h2>
                  <p className="text-xs text-neutral-400">{item.tag}</p>
                  <span className="text-sm font-extrabold text-primary">
                    ${item.price}
                  </span>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.id)}
                    className="text-neutral-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(item);
                      toggleWishlist(item.id);
                    }}
                    className="flex items-center gap-1 rounded-lg bg-[#0F1035] px-2.5 py-1 text-[11px] font-bold text-white"
                  >
                    <Plus className="h-3 w-3" />
                    Move to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <BottomNavbar />
    </div>
  );
}
