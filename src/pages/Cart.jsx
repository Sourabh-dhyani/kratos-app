import React from "react";
import { ArrowLeft, Trash2, Plus, Minus, ArrowRight, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BottomNavbar from "../components/BottomNavbar";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, cartSubtotal, clearCart, showToast } = useCart();
  const shipping = cartSubtotal > 50 ? 0 : 5.99;
  const total = cartSubtotal + (cart.length > 0 ? shipping : 0);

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
        <h1 className="text-base font-bold text-[#0F1035]">My Cart</h1>
        <div className="w-9" />
      </header>

      <main className="px-4 pt-[68px] md:pt-[102px] space-y-4">
        {cart.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <p className="text-sm font-semibold text-neutral-500">
              Your cart is currently empty.
            </p>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="inline-flex rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-md"
            >
              Explore Carbon Insoles
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-3">
              {cart.map((item) => (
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
                    <p className="text-xs text-neutral-400">
                      Size: {item.size || "10.5 US"}
                    </p>
                    <span className="text-sm font-extrabold text-primary">
                      ${item.price}
                    </span>
                  </div>

                  <div className="flex flex-col items-end justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-neutral-400 hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-[#F7F8FA] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-neutral-600 hover:text-black"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-neutral-600 hover:text-black"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Guarantee Callout */}
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>30-Day Money-Back Stride Guarantee Included</span>
            </div>

            {/* Summary */}
            <div className="rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-4 space-y-2 text-xs">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="font-semibold">${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span className="font-semibold text-emerald-600">
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-neutral-200 pt-2 flex justify-between text-sm font-extrabold text-[#0F1035]">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  clearCart();
                  showToast("🎉 Order placed successfully! Tracking active in Orders.");
                  navigate("/orders");
                }}
                className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-white shadow-md active:scale-95 transition"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}
      </main>

      <BottomNavbar />
    </div>
  );
}
