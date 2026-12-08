import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Heart, ChevronDown, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, isInWishlist, toggleWishlist } = useCart();
  const [size, setSize] = useState("");
  const [sizeOpen, setSizeOpen] = useState(false);
  const sizeRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (sizeRef.current && !sizeRef.current.contains(e.target)) {
        setSizeOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("touchstart", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("touchstart", close);
    };
  }, []);

  const product = products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FAFAFB] text-[#0F1035]">
        <Navbar />
        <p className="text-sm font-semibold">Product not found</p>
        <button
          type="button"
          onClick={() => navigate("/explore")}
          className="rounded-xl bg-[#0F1035] px-5 py-3 text-xs font-semibold text-white"
        >
          Back to Explore
        </button>
        <BottomNavbar />
      </div>
    );
  }

  const saved = isInWishlist(product.id);

  return (
    <div className="min-h-screen bg-[#FAFAFB] font-sans text-[#0F1035]">
      <Navbar />

      {/* Header */}
      <div aria-hidden="true" className="h-[60px] md:h-[94px]" />
      <header className="sticky top-[60px] z-20 flex items-center justify-between bg-[#FAFAFB]/90 px-4 py-3 backdrop-blur md:top-[94px]">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white"
        >
          <ArrowLeft size={18} />
        </button>

        <h1 className="text-sm font-bold">Product Details</h1>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={saved}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white"
        >
          <Heart
            size={18}
            className={saved ? "fill-red-500 text-red-500" : "text-[#0F1035]"}
          />
        </button>
      </header>

      <main className="mx-auto max-w-2xl px-4 pb-48">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-square w-full rounded-3xl bg-[#F5F6F8] object-cover"
        />

        <p className="mt-5 text-[10px] font-semibold uppercase tracking-wide text-neutral-400">
          {product.tag}
        </p>

        <div className="mt-1 flex items-start justify-between gap-3">
          <h2 className="text-xl font-extrabold leading-tight">
            {product.name}
          </h2>
          <span className="shrink-0 text-xl font-extrabold">
            ${Number(product.price).toLocaleString()}
          </span>
        </div>

        {product.rating != null && (
          <p className="mt-2 text-xs font-semibold text-amber-500">
            ★ {product.rating}
            {product.reviews != null && (
              <span className="ml-1 font-normal text-neutral-400">
                ({product.reviews} reviews)
              </span>
            )}
          </p>
        )}

        {product.description && (
          <p className="mt-4 text-sm leading-6 text-neutral-600">
            {product.description}
          </p>
        )}

        <section className="mt-6" ref={sizeRef}>
          <h3 className="mb-2 text-sm font-bold">Shoe Size (US)</h3>

          <button
            type="button"
            onClick={() => setSizeOpen((o) => !o)}
            aria-haspopup="listbox"
            aria-expanded={sizeOpen}
            className={`flex h-12 w-full items-center justify-between rounded-xl border bg-white px-4 text-sm font-semibold transition ${
              sizeOpen || size ? "border-[#0F1035]" : "border-neutral-200"
            }`}
          >
            <span className={size ? "text-[#0F1035]" : "text-neutral-400"}>
              {size ? `US ${size}` : "Select a size"}
            </span>
            <ChevronDown
              size={18}
              className={`text-neutral-500 transition-transform ${
                sizeOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {sizeOpen && (
            <ul
              role="listbox"
              className="mt-2 max-h-56 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-1.5 shadow-sm"
            >
              {(product.sizes || []).map((s) => {
                const active = size === String(s);
                return (
                  <li key={s}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSize(String(s));
                        setSizeOpen(false);
                      }}
                      className={`flex h-11 w-full items-center justify-between rounded-lg px-3 text-sm font-semibold transition ${
                        active
                          ? "bg-[#0F1035] text-white"
                          : "text-[#0F1035] hover:bg-neutral-100"
                      }`}
                    >
                      US {s}
                      {active && <Check size={16} />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>

      {/* Sticky Add to Cart */}
      <div className="fixed inset-x-0 bottom-[100px] z-30 border-t border-neutral-100 bg-white px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-2xl">
          <button
            type="button"
            disabled={!size}
            onClick={() => {
              addToCart(product, `${size} US`);
              navigate("/cart");
            }}
            className="h-12 w-full rounded-xl bg-[#0F1035] text-sm font-bold text-white transition enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-neutral-300"
          >
            {size
              ? `Add to Cart · $${Number(product.price).toLocaleString()}`
              : "Select a size to continue"}
          </button>
        </div>
      </div>

      <BottomNavbar />
    </div>
  );
}
