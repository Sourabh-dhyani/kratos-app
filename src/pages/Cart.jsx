import React from "react";
import {
  ArrowLeft,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import BottomNavbar from "../components/BottomNavbar";

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FEE = 5.99;

export default function Cart() {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    clearCart,
    showToast,
  } = useCart();

  const hasItems = cart.length > 0;
  const itemCount = cart.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const shipping =
    !hasItems || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = cartSubtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progress = Math.min(
    100,
    (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100,
  );

  const handleCheckout = () => navigate("/checkout");

  return (
    <div className="min-h-full bg-[#FAFAFB] font-sans text-[#0F1035] pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 flex w-full items-center justify-between border-b border-neutral-100 bg-white/95 px-4 pt-3.5 pb-3 backdrop-blur-md md:pt-12">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="text-center">
          <h1 className="text-base font-bold leading-tight">My Cart</h1>
        </div>

        <div className="w-9" />
      </header>

      <main
        className={`mx-auto max-w-2xl space-y-4 px-4 pt-[76px] md:pt-[110px] ${
          hasItems ? "pb-56" : ""
        }`}
      >
        {!hasItems ? (
          /* EMPTY STATE */
          <div className="flex flex-col items-center py-24 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100">
              <ShoppingBag className="h-8 w-8 text-neutral-400" />
            </div>
            <h2 className="text-base font-bold">Your cart is empty</h2>
            <p className="mt-1.5 max-w-[240px] text-xs leading-5 text-neutral-400">
              Add a pair of insoles and they'll show up here.
            </p>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="mt-6 rounded-xl bg-[#0F1035] px-6 py-3 text-xs font-bold text-white transition active:scale-95"
            >
              Start Exploring
            </button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            <div className="rounded-2xl border border-neutral-100 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Truck className="h-4 w-4 text-[#0F1035]" />
                {remainingForFree > 0 ? (
                  <span>
                    Add{" "}
                    <span className="font-extrabold">
                      ${remainingForFree.toFixed(2)}
                    </span>{" "}
                    more for free shipping
                  </span>
                ) : (
                  <span className="text-emerald-600">
                    You've unlocked free shipping
                  </span>
                )}
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    remainingForFree > 0 ? "bg-[#0F1035]" : "bg-emerald-500"
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Cart items */}
            <div className="space-y-3">
              {cart.map((item) => (
                <article
                  key={`${item.id}-${item.size}`}
                  className="flex gap-3 rounded-2xl border border-neutral-100 bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.025)]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="h-24 w-24 shrink-0 cursor-pointer rounded-xl bg-[#F5F6F8] object-cover"
                  />

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="line-clamp-2 text-sm font-bold leading-tight">
                          {item.name}
                        </h2>
                        {item.size && (
                          <span className="mt-1.5 inline-block rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-600">
                            {item.size}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id, item.size)}
                        aria-label={`Remove ${item.name}`}
                        className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <span className="text-sm font-extrabold">
                        ${(Number(item.price) * item.quantity).toFixed(2)}
                      </span>

                      <div className="flex items-center rounded-xl border border-neutral-200 bg-[#F7F8FA]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1, item.size)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                          className="flex h-8 w-8 items-center justify-center text-neutral-600 transition active:scale-90 disabled:opacity-30"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1, item.size)}
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center text-neutral-600 transition active:scale-90"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Order summary */}
            <section className="space-y-2.5 rounded-2xl border border-neutral-100 bg-white p-4 text-xs">
              <h3 className="mb-1 text-sm font-bold">Order Summary</h3>
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span className="font-semibold text-[#0F1035]">
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Shipping</span>
                <span
                  className={`font-semibold ${
                    shipping === 0 ? "text-emerald-600" : "text-[#0F1035]"
                  }`}
                >
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-dashed border-neutral-200 pt-3 text-sm font-extrabold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </section>

            {/* Guarantee */}
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>30-Day Money-Back Stride Guarantee included</span>
            </div>
          </>
        )}
      </main>

      {/* Sticky checkout bar */}
      {hasItems && (
        <div className="fixed inset-x-0 bottom-[100px] z-30 border-t border-neutral-100 bg-white px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex max-w-2xl items-center gap-4">
            <div className="shrink-0">
              <p className="text-[11px] text-neutral-400">Total</p>
              <p className="text-lg font-extrabold leading-tight">
                ${total.toFixed(2)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F1035] text-sm font-bold text-white transition active:scale-[0.98]"
            >
              Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <BottomNavbar />
    </div>
  );
}
