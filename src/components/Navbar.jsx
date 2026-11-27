import React, { useState } from "react";
import {
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronRight,
  Home,
  Compass,
  Zap,
  Truck,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, wishlist } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNav = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* Top Navbar (Fixed at Top) */}
      <header className="fixed top-0 left-0 right-0 z-30 w-full bg-white/95 backdrop-blur-md px-4 pt-3.5 md:pt-12 pb-2.5 flex items-center justify-between border-b border-neutral-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {/* Left: Profile Avatar */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Profile"
            onClick={() => navigate("/profile")}
            className="w-9 h-9 rounded-full bg-[#ECEEF5] flex items-center justify-center text-[#5A607F] hover:ring-2 hover:ring-primary/20 transition shrink-0 active:scale-95"
          >
            <User className="w-4 h-4 fill-current" />
          </button>
        </div>

        {/* Center: Brand Name */}
        <button
          type="button"
          onClick={() => navigate("/home")}
          className="flex items-center gap-1 text-sm font-black tracking-widest uppercase text-[#0F1035] hover:text-primary transition"
        >
          <span>KRATOS</span>
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </button>

        {/* Right: Wishlist + Cart + Menu */}
        <div className="flex items-center gap-2.5 text-[#0F1035]">
          <button
            type="button"
            aria-label="Wishlist"
            onClick={() => navigate("/wishlist")}
            className="relative p-1.5 rounded-full hover:bg-neutral-100 transition active:scale-95"
          >
            <Heart className="w-5 h-5 stroke-[1.75]" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label={`Cart, ${cartCount} items`}
            onClick={() => navigate("/cart")}
            className="relative p-1.5 rounded-full hover:bg-neutral-100 transition active:scale-95"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setIsMenuOpen(true)}
            className="p-1.5 rounded-full hover:bg-neutral-100 transition active:scale-95"
          >
            <Menu className="w-5 h-5 stroke-[1.75]" />
          </button>
        </div>
      </header>

      {/* Full-Screen Navigation Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex h-full w-full flex-col bg-white rounded-none shadow-none overflow-y-auto no-scrollbar animate-in fade-in duration-200">
          {/* Menu Top Header (Full Width, No Rounded Border) */}
          <div className="sticky top-0 z-20 flex items-center justify-between border-b border-neutral-100 bg-white/95 px-5 pt-4 md:pt-12 pb-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white font-black text-xs shadow-sm">
                K
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-[#0F1035]">
                  KRATOS
                </span>
                <p className="text-[9px] font-semibold text-neutral-400 uppercase tracking-widest">
                  Performance Lab
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 hover:bg-neutral-200 hover:text-black transition active:scale-90"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

            {/* Athlete Quick Banner */}
            <div className="p-4 pb-2">
              <button
                type="button"
                onClick={() => handleNav("/profile")}
                className="w-full text-left rounded-2xl bg-gradient-to-r from-[#0F1035] to-[#1c1e54] p-3.5 text-white shadow-md transition hover:shadow-lg active:scale-[0.99]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/20 font-black text-sm text-primary">
                      AM
                    </div>
                    <div>
                      <h3 className="text-xs font-bold leading-tight text-white">
                        Alex Morgan
                      </h3>
                      <p className="text-[10px] text-neutral-300">
                        Pro Athlete &bull; Size 10.5 US
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-neutral-400" />
                </div>
              </button>
            </div>

            {/* Navigation Sections */}
            <nav className="flex-1 px-4 py-2 space-y-4">
              {/* Category 1: Gear & Fit */}
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  Shop & Gear
                </p>
                <div className="mt-1.5 space-y-1">
                  <button
                    type="button"
                    onClick={() => handleNav("/home")}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition ${
                      location.pathname === "/home"
                        ? "bg-primary/10 text-primary font-bold"
                        : "hover:bg-neutral-50 text-[#0F1035]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600">
                        <Home className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold leading-tight">Home</div>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          Featured carbon gear
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-neutral-300" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav("/explore")}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition ${
                      location.pathname === "/explore"
                        ? "bg-primary/10 text-primary font-bold"
                        : "hover:bg-neutral-50 text-[#0F1035]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-primary">
                        <Compass className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold leading-tight">
                          <span>Explore Insoles</span>
                          <span className="rounded bg-primary px-1.5 py-0.2 text-[9px] font-extrabold text-white">
                            NEW
                          </span>
                        </div>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          All 6 high-rebound models
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-neutral-300" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav("/fit-guide")}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition ${
                      location.pathname === "/fit-guide"
                        ? "bg-primary/10 text-primary font-bold"
                        : "hover:bg-neutral-50 text-[#0F1035]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                        <Zap className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-bold leading-tight">
                          <span>Arch Fit Guide</span>
                          <span className="rounded bg-emerald-100 px-1.5 py-0.2 text-[9px] font-extrabold text-emerald-800">
                            AI FIT
                          </span>
                        </div>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          Match your stride in 30s
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-neutral-300" />
                  </button>
                </div>
              </div>

              {/* Category 2: Cart & Bag */}
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  Cart & Saved
                </p>
                <div className="mt-1.5 space-y-1">
                  <button
                    type="button"
                    onClick={() => handleNav("/cart")}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition ${
                      location.pathname === "/cart"
                        ? "bg-primary/10 text-primary font-bold"
                        : "hover:bg-neutral-50 text-[#0F1035]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600">
                        <ShoppingBag className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold leading-tight">
                          Shopping Cart
                        </div>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          Fast checkout & guarantee
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-bold text-[#0F1035]">
                        {cartCount}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-neutral-300" />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav("/wishlist")}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition ${
                      location.pathname === "/wishlist"
                        ? "bg-primary/10 text-primary font-bold"
                        : "hover:bg-neutral-50 text-[#0F1035]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500">
                        <Heart className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold leading-tight">
                          Saved Insoles
                        </div>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          Your favorite picks
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-bold text-[#0F1035]">
                        {wishlist.length}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-neutral-300" />
                    </div>
                  </button>
                </div>
              </div>

              {/* Category 3: Orders & Account */}
              <div>
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  Account & Support
                </p>
                <div className="mt-1.5 space-y-1">
                  <button
                    type="button"
                    onClick={() => handleNav("/orders")}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition ${
                      location.pathname === "/orders"
                        ? "bg-primary/10 text-primary font-bold"
                        : "hover:bg-neutral-50 text-[#0F1035]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <Truck className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold leading-tight">
                          Orders & Tracking
                        </div>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          Track active shipments
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-neutral-300" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav("/profile")}
                    className={`flex w-full items-center justify-between rounded-xl p-2.5 text-left transition ${
                      location.pathname === "/profile"
                        ? "bg-primary/10 text-primary font-bold"
                        : "hover:bg-neutral-50 text-[#0F1035]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600">
                        <User className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold leading-tight">
                          Profile & Settings
                        </div>
                        <p className="text-[10px] text-neutral-400 font-normal">
                          Gait profile & preferences
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 text-neutral-300" />
                  </button>
                </div>
              </div>

              {/* Tech Callout Card */}
              <div className="rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#0F1035]">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Carbon Shield™ Guarantee</span>
                </div>
                <p className="text-[10px] leading-relaxed text-neutral-500">
                  Every insole includes our 1-year carbon fracture warranty & 30-day stride test.
                </p>
              </div>
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-neutral-100 bg-white space-y-2 mt-auto">
              <button
                type="button"
                onClick={() => handleNav("/")}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-neutral-100 py-2.5 text-xs font-bold text-neutral-700 hover:bg-neutral-200 transition active:scale-98"
              >
                <span>Starter / Splash Screen</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <p className="text-center text-[10px] font-semibold text-neutral-400">
                KRATOS PERFORMANCE LAB &bull; v2.4
              </p>
            </div>
        </div>
      )}
    </>
  );
}
