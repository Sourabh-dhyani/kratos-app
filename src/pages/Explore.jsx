import React, { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Heart,
  Plus,
  X,
  ChevronDown,
  RotateCcw,
  PackageSearch,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["All", "Running", "Court & Turf", "Everyday", "Recovery"];

const SIZES = ["All", "6", "7", "8", "9", "10", "11", "12"];

const SORT_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "Price: Low to High", value: "price-low" },
  { label: "Price: High to Low", value: "price-high" },
  { label: "Top Rated", value: "rating" },
];

export default function Explore() {
  const navigate = useNavigate();
  const { products } = useCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSize, setSelectedSize] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const [showFilters, setShowFilters] = useState(false);

  // Maximum price from available products
  const maxProductPrice = useMemo(() => {
    return Math.ceil(Math.max(0, ...products.map((p) => Number(p.price) || 0)));
  }, [products]);

  const [maxPrice, setMaxPrice] = useState(null);

  const effectiveMaxPrice = maxPrice ?? maxProductPrice;

  // Product filtering
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        (product.tag || "").toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      // Supports products with a sizes array
      const matchesSize =
        selectedSize === "All" ||
        (Array.isArray(product.sizes) &&
          product.sizes.map(String).includes(selectedSize));

      const matchesPrice = Number(product.price) <= effectiveMaxPrice;

      return matchesSearch && matchesCategory && matchesSize && matchesPrice;
    });

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;

      case "price-high":
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;

      case "rating":
        result.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
        break;

      default:
        break;
    }

    return result;
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedSize,
    effectiveMaxPrice,
    sortBy,
  ]);

  const activeFilterCount =
    (selectedSize !== "All" ? 1 : 0) +
    (maxPrice !== null && maxPrice < maxProductPrice ? 1 : 0) +
    (sortBy !== "default" ? 1 : 0);

  const clearFilters = () => {
    setSelectedCategory("All");
    setSelectedSize("All");
    setMaxPrice(null);
    setSortBy("default");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] font-sans text-[#0F1035]">
      <Navbar />

      <main className="mx-auto max-w-2xl space-y-5 px-4 pb-36 pt-[80px] md:pt-[110px]">
        {/* HEADER */}
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Explore Insoles
          </h1>

          <p className="mt-1 text-xs text-neutral-500">
            Find the right insoles for your everyday comfort.
          </p>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="flex items-center gap-2.5">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search insoles..."
              aria-label="Search insoles"
              className="
                h-12 w-full rounded-2xl
                border border-neutral-200
                bg-white
                pl-11 pr-4
                text-sm
                outline-none
                transition
                placeholder:text-neutral-400
                focus:border-[#0F1035]
              "
            />
          </div>

          {/* Filter Button */}
          <button
            type="button"
            onClick={() => setShowFilters(true)}
            aria-label="Open product filters"
            className="
              relative flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-2xl
              border border-neutral-200
              bg-white
              transition
              hover:bg-neutral-50
              active:scale-95
            "
          >
            <SlidersHorizontal size={19} />

            {activeFilterCount > 0 && (
              <span
                className="
                  absolute -right-1 -top-1
                  flex h-5 w-5 items-center justify-center
                  rounded-full
                  bg-[#0F1035]
                  text-[10px] font-bold text-white
                "
              >
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* CATEGORY CHIPS */}
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`
                  shrink-0 rounded-full
                  px-4 py-2.5
                  text-xs font-semibold
                  transition-all duration-200
                  ${
                    active
                      ? "bg-[#0F1035] text-white shadow-sm"
                      : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300"
                  }
                `}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* RESULTS HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold">All Products</h2>

            <p className="mt-0.5 text-[11px] text-neutral-400">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"} found
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-1 text-xs font-semibold text-neutral-600"
          >
            Sort & Filter
            <ChevronDown size={14} />
          </button>
        </div>

        {/* PRODUCT GRID */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((item) => {
              // const saved = isInWishlist(item.id);

              return (
                <article
                  key={item.id}
                  className="
                    flex flex-col overflow-hidden
                    rounded-[20px]
                    border border-neutral-100
                    bg-white
                    p-2.5
                    shadow-[0_2px_12px_rgba(0,0,0,0.025)]
                    transition-shadow
                    hover:shadow-md
                  "
                >
                  {/* PRODUCT IMAGE */}
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F5F6F8]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      onClick={() => navigate(`/product/${item.id}`)}
                      className="h-full w-full cursor-pointer object-cover"
                    />
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="flex flex-1 flex-col px-1 pt-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-neutral-400">
                      {item.tag}
                    </p>

                    <h3
                      onClick={() => navigate(`/product/${item.id}`)}
                      className="mt-1 line-clamp-2 min-h-[36px] cursor-pointer text-[13px] font-bold leading-[18px]"
                    >
                      {item.name}
                    </h3>

                    {/* Rating */}
                    {item.rating != null && (
                      <div className="mt-2 flex items-center gap-1">
                        <span className="text-xs font-bold text-amber-500">
                          ★ {item.rating}
                        </span>

                        {item.reviews != null && (
                          <span className="text-[10px] text-neutral-400">
                            ({item.reviews})
                          </span>
                        )}
                      </div>
                    )}

                    {/* PRICE */}
                    <div className="mt-auto pt-4 pb-1">
                      <span className="text-sm font-extrabold">
                        ${Number(item.price).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100">
              <PackageSearch size={28} className="text-neutral-400" />
            </div>

            <h3 className="text-base font-bold">No products found</h3>

            <p className="mt-2 max-w-[230px] text-xs leading-5 text-neutral-400">
              Try changing your search or filters to find more insoles.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="
                mt-5 rounded-xl
                bg-[#0F1035]
                px-5 py-3
                text-xs font-semibold text-white
              "
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      {/* FILTER BOTTOM SHEET */}
      {showFilters && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
          {/* Overlay */}
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setShowFilters(false)}
            className="absolute inset-0 bg-black/40"
          />

          {/* Sheet */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
            className="
              relative z-10
              flex max-h-[85vh] w-full max-w-2xl
              flex-col
              rounded-t-[28px]
              bg-white
              shadow-2xl
            "
          >
            {/* Handle */}
            <div className="flex justify-center pt-3">
              <div className="h-1 w-10 rounded-full bg-neutral-200" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
              <div>
                <h2 className="text-lg font-extrabold">Filters</h2>

                <p className="mt-0.5 text-xs text-neutral-400">
                  Refine your product search
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowFilters(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* FILTER CONTENT */}
            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-5">
              {/* SHOE SIZE */}
              <section>
                <h3 className="mb-3 text-sm font-bold">Shoe Size</h3>

                <div className="grid grid-cols-5 gap-2">
                  {SIZES.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`
                        h-11 rounded-xl
                        text-xs font-semibold
                        transition
                        ${
                          selectedSize === size
                            ? "bg-[#0F1035] text-white"
                            : "border border-neutral-200 bg-white text-neutral-600"
                        }
                      `}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </section>

              {/* PRICE RANGE */}
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-bold">Maximum Price</h3>

                  <span className="text-sm font-bold text-[#0F1035]">
                    ${effectiveMaxPrice.toLocaleString()}
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max={maxProductPrice}
                  step="1"
                  value={effectiveMaxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  aria-label="Maximum price"
                  className="w-full cursor-pointer accent-[#0F1035]"
                />

                <div className="mt-2 flex justify-between text-[11px] text-neutral-400">
                  <span>$0</span>
                  <span>${maxProductPrice.toLocaleString()}</span>
                </div>
              </section>

              {/* SORT */}
              <section>
                <h3 className="mb-3 text-sm font-bold">Sort By</h3>

                <div className="space-y-2">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setSortBy(option.value)}
                      className={`
                        flex w-full items-center justify-between
                        rounded-xl border
                        px-4 py-3.5
                        text-left text-xs font-semibold
                        transition
                        ${
                          sortBy === option.value
                            ? "border-[#0F1035] bg-[#F7F8FA] text-[#0F1035]"
                            : "border-neutral-200 text-neutral-600"
                        }
                      `}
                    >
                      {option.label}

                      <span
                        className={`
                          flex h-5 w-5 items-center justify-center
                          rounded-full border
                          ${
                            sortBy === option.value
                              ? "border-[#0F1035] bg-[#0F1035] text-white"
                              : "border-neutral-300"
                          }
                        `}
                      >
                        {sortBy === option.value && <Check size={12} />}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* FILTER FOOTER */}
            <div className="flex gap-3 border-t border-neutral-100 bg-white px-5 py-4 pb-[max(20px,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={clearFilters}
                className="
                  flex h-12 flex-1
                  items-center justify-center gap-2
                  rounded-xl
                  border border-neutral-200
                  text-xs font-bold
                  text-[#0F1035]
                "
              >
                <RotateCcw size={15} />
                Reset
              </button>

              <button
                type="button"
                onClick={() => setShowFilters(false)}
                className="
                  h-12 flex-[2]
                  rounded-xl
                  bg-[#0F1035]
                  text-xs font-bold
                  text-white
                  transition
                  active:scale-[0.98]
                "
              >
                Show {filteredProducts.length} Products
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavbar />
    </div>
  );
}
