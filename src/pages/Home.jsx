import React, { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Heart,
  Plus,
  ArrowRight,
  ShieldCheck,
  Footprints,
} from "lucide-react";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["All", "Running", "Court & Turf", "Everyday", "Recovery"];

export default function Home() {
  const navigate = useNavigate();
  const { products, addToCart, isInWishlist, toggleWishlist } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredInsoles = products.filter((item) => {
    const matchesCat =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-full bg-white font-sans text-[#0F1035] pb-24">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="px-4 pt-[68px] md:pt-[102px] space-y-6">
        {/* Greeting + Search Bar */}
        <section className="space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Kratos Performance
            </p>
            <h1 className="mt-0.5 text-xl font-extrabold tracking-tight text-[#0F1035]">
              Find your stride
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search carbon insoles, sports..."
                className="h-11 w-full rounded-xl border border-neutral-200 bg-[#F7F8FA] pl-10 pr-3 text-sm text-[#0F1035] outline-none placeholder:text-neutral-400 focus:border-[#0F1035] focus:bg-white"
              />
            </div>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              aria-label="Filter products"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-[#0F1035] hover:bg-neutral-50"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Promo Hero Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#0F1035] p-5 text-white">
          <div className="relative z-10 max-w-[230px]">
            <span className="inline-block rounded-md bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              Carbon Series
            </span>
            <h2 className="mt-2.5 text-lg font-extrabold leading-snug tracking-tight">
              Engineered Propulsion For Every Mile
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-neutral-300">
              Aerospace-grade carbon fiber plates tuned for impact protection.
            </p>
            <button
              type="button"
              onClick={() => {
                addToCart(products[0]);
                navigate("/cart");
              }}
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-xs font-bold text-[#0F1035] hover:bg-neutral-100 transition active:scale-95"
            >
              Shop Carbon Pro
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* Category Pills */}
        <section>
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
        </section>

        {/* Popular Insoles Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold tracking-tight text-[#0F1035]">
              Popular Insoles
            </h2>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="text-xs font-semibold text-primary hover:underline"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {filteredInsoles.slice(0, 4).map((item) => {
              const saved = isInWishlist(item.id);
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-2.5 shadow-sm"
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
        </section>

        {/* Quick Actions: Fit Finder & Warranty */}
        <section className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate("/fit-guide")}
            className="text-left rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-3.5 hover:border-primary/40 transition active:scale-95"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-neutral-200 text-primary">
              <Footprints className="h-4 w-4" />
            </div>
            <h3 className="mt-2.5 text-xs font-bold text-[#0F1035]">
              Arch Fit Guide
            </h3>
            <p className="mt-0.5 text-[11px] leading-relaxed text-neutral-500">
              Match your arch type in 30 seconds.
            </p>
          </button>

          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="text-left rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-3.5 hover:border-primary/40 transition active:scale-95"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-neutral-200 text-[#0F1035]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h3 className="mt-2.5 text-xs font-bold text-[#0F1035]">
              Register Warranty
            </h3>
            <p className="mt-0.5 text-[11px] leading-relaxed text-neutral-500">
              Activate your 1-year carbon guarantee.
            </p>
          </button>
        </section>
      </main>

      <BottomNavbar />
    </div>
  );
}
