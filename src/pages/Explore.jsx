import React, { useState } from "react";
import { Search, SlidersHorizontal, Heart, Plus, Check } from "lucide-react";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["All", "Running", "Court & Turf", "Everyday", "Recovery"];

export default function Explore() {
  const { products, addToCart, isInWishlist, toggleWishlist } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-full bg-white font-sans text-[#0F1035] pb-24">
      <Navbar />

      <main className="px-4 pt-[68px] md:pt-[102px] space-y-4">
        {/* Title */}
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#0F1035]">
            Explore Insoles
          </h1>
          <p className="text-xs text-neutral-500">
            Performance gear tuned for every footstrike.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search carbon plates, recovery..."
            className="h-11 w-full rounded-xl border border-neutral-200 bg-[#F7F8FA] pl-10 pr-3 text-sm text-[#0F1035] outline-none placeholder:text-neutral-400 focus:border-[#0F1035] focus:bg-white"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === category
                  ? "bg-[#0F1035] text-white"
                  : "border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between pt-1 text-xs text-neutral-500">
          <span>Showing {filteredProducts.length} models</span>
          <span className="font-semibold text-primary">Carbon Engineered</span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((item) => {
            const saved = isInWishlist(item.id);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-2.5 transition hover:shadow-sm"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F7F8FA]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item.id)}
                      aria-label={`Save ${item.name}`}
                      className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-white transition ${
                        saved ? "text-red-500 fill-red-500" : "text-[#0F1035]"
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${saved ? "fill-red-500" : ""}`}
                      />
                    </button>
                  </div>

                  <p className="mt-2.5 text-[11px] font-medium text-neutral-400">
                    {item.tag}
                  </p>
                  <h3 className="mt-0.5 text-sm font-bold leading-tight text-[#0F1035]">
                    {item.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-1 text-[11px] text-amber-500 font-bold">
                    <span>★ {item.rating}</span>
                    <span className="text-neutral-400 font-normal">
                      ({item.reviews})
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-[#0F1035]">
                    ${item.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    aria-label={`Add ${item.name} to cart`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F1035] text-white hover:bg-primary transition active:scale-95"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <BottomNavbar />
    </div>
  );
}
