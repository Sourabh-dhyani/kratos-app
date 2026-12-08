import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Banknote,
  ReceiptText,
  ShoppingBag,
  Lock,
  Check,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import BottomNavbar from "../components/BottomNavbar";

const FREE_SHIPPING_THRESHOLD = 50;
const SHIPPING_FEE = 5.99;

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
];

const inputClass = (error) =>
  `h-12 w-full rounded-xl border bg-white px-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#0F1035] ${
    error ? "border-red-400" : "border-neutral-200"
  }`;

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-neutral-600">
        {label}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-[11px] text-red-500">{error}</span>
      )}
    </label>
  );
}

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, clearCart, showToast } = useCart();

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    line1: "",
    city: "",
    state: "",
    zip: "",
  });
  const [payment, setPayment] = useState("card");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState({});

  const hasItems = cart.length > 0;
  const shipping =
    !hasItems || cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = cartSubtotal + shipping;

  const setAddr = (key) => (e) => {
    setAddress((a) => ({ ...a, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const setCardField = (key, value) => {
    setCard((c) => ({ ...c, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!address.fullName.trim()) e.fullName = "Enter your full name";
    if (address.phone.replace(/\D/g, "").length < 10)
      e.phone = "Enter a valid phone number";
    if (!address.line1.trim()) e.line1 = "Enter your street address";
    if (!address.city.trim()) e.city = "Enter your city";
    if (!address.state.trim()) e.state = "Enter your state";
    if (address.zip.replace(/\D/g, "").length < 5) e.zip = "Enter a valid ZIP";

    if (payment === "card") {
      if (card.number.replace(/\D/g, "").length < 16)
        e.number = "Enter a valid card number";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) e.expiry = "Use MM/YY";
      if (card.cvv.length < 3) e.cvv = "Invalid CVV";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    clearCart();
    showToast("🎉 Order placed successfully! Tracking active in Orders.");
    navigate("/orders");
  };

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
        <h1 className="text-base font-bold">Checkout</h1>
        <div className="w-9" />
      </header>

      <main
        className={`mx-auto max-w-2xl space-y-4 px-4 pt-[76px] md:pt-[110px] ${
          hasItems ? "pb-56" : ""
        }`}
      >
        {!hasItems ? (
          <div className="flex flex-col items-center py-24 text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100">
              <ShoppingBag className="h-8 w-8 text-neutral-400" />
            </div>
            <h2 className="text-base font-bold">Nothing to checkout</h2>
            <p className="mt-1.5 text-xs text-neutral-400">
              Your cart is empty.
            </p>
            <button
              type="button"
              onClick={() => navigate("/explore")}
              className="mt-6 rounded-xl bg-[#0F1035] px-6 py-3 text-xs font-bold text-white"
            >
              Start Exploring
            </button>
          </div>
        ) : (
          <>
            {/* ADDRESS */}
            <section className="space-y-3 rounded-2xl border border-neutral-100 bg-white p-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <h2 className="text-sm font-bold">Delivery Address</h2>
              </div>

              <Field label="Full name" error={errors.fullName}>
                <input
                  value={address.fullName}
                  onChange={setAddr("fullName")}
                  autoComplete="name"
                  placeholder="John Doe"
                  className={inputClass(errors.fullName)}
                />
              </Field>

              <Field label="Phone number" error={errors.phone}>
                <input
                  type="tel"
                  inputMode="tel"
                  value={address.phone}
                  onChange={setAddr("phone")}
                  autoComplete="tel"
                  placeholder="(555) 123-4567"
                  className={inputClass(errors.phone)}
                />
              </Field>

              <Field label="Street address" error={errors.line1}>
                <input
                  value={address.line1}
                  onChange={setAddr("line1")}
                  autoComplete="address-line1"
                  placeholder="123 Main Street, Apt 4B"
                  className={inputClass(errors.line1)}
                />
              </Field>

              <div className="grid grid-cols-2 gap-3">
                <Field label="City" error={errors.city}>
                  <input
                    value={address.city}
                    onChange={setAddr("city")}
                    autoComplete="address-level2"
                    placeholder="City"
                    className={inputClass(errors.city)}
                  />
                </Field>
                <Field label="State" error={errors.state}>
                  <input
                    value={address.state}
                    onChange={setAddr("state")}
                    autoComplete="address-level1"
                    placeholder="State"
                    className={inputClass(errors.state)}
                  />
                </Field>
              </div>

              <Field label="ZIP code" error={errors.zip}>
                <input
                  inputMode="numeric"
                  value={address.zip}
                  onChange={(e) =>
                    setAddr("zip")({
                      target: {
                        value: e.target.value.replace(/\D/g, "").slice(0, 6),
                      },
                    })
                  }
                  autoComplete="postal-code"
                  placeholder="10001"
                  className={inputClass(errors.zip)}
                />
              </Field>
            </section>

            {/* PAYMENT */}
            <section className="space-y-3 rounded-2xl border border-neutral-100 bg-white p-4">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                <h2 className="text-sm font-bold">Payment Method</h2>
              </div>

              <div
                className="space-y-2"
                role="radiogroup"
                aria-label="Payment method"
              >
                {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => {
                  const active = payment === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPayment(id)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition ${
                        active
                          ? "border-[#0F1035] bg-[#F7F8FA]"
                          : "border-neutral-200"
                      }`}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="flex-1 text-sm font-semibold">
                        {label}
                      </span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          active
                            ? "border-[#0F1035] bg-[#0F1035] text-white"
                            : "border-neutral-300"
                        }`}
                      >
                        {active && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {payment === "card" ? (
                <div className="space-y-3 pt-1">
                  <Field label="Card number" error={errors.number}>
                    <input
                      inputMode="numeric"
                      autoComplete="cc-number"
                      value={card.number}
                      onChange={(e) =>
                        setCardField(
                          "number",
                          e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 16)
                            .replace(/(.{4})/g, "$1 ")
                            .trim(),
                        )
                      }
                      placeholder="1234 5678 9012 3456"
                      className={inputClass(errors.number)}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Expiry" error={errors.expiry}>
                      <input
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        value={card.expiry}
                        onChange={(e) => {
                          const d = e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 4);
                          setCardField(
                            "expiry",
                            d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d,
                          );
                        }}
                        placeholder="MM/YY"
                        className={inputClass(errors.expiry)}
                      />
                    </Field>
                    <Field label="CVV" error={errors.cvv}>
                      <input
                        inputMode="numeric"
                        type="password"
                        autoComplete="cc-csc"
                        value={card.cvv}
                        onChange={(e) =>
                          setCardField(
                            "cvv",
                            e.target.value.replace(/\D/g, "").slice(0, 4),
                          )
                        }
                        placeholder="•••"
                        className={inputClass(errors.cvv)}
                      />
                    </Field>
                  </div>
                  <p className="flex items-center gap-1.5 text-[11px] text-neutral-400">
                    <Lock className="h-3 w-3" />
                    Your payment details are encrypted
                  </p>
                </div>
              ) : (
                <p className="rounded-xl bg-neutral-50 p-3 text-xs text-neutral-500">
                  Pay in cash when your order arrives.
                </p>
              )}
            </section>

            {/* ORDER SUMMARY */}
            <section className="space-y-3 rounded-2xl border border-neutral-100 bg-white p-4">
              <div className="flex items-center gap-2">
                <ReceiptText className="h-4 w-4" />
                <h2 className="text-sm font-bold">Order Summary</h2>
              </div>

              <div className="space-y-3">
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-14 shrink-0 rounded-xl bg-[#F5F6F8] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-xs font-bold">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-neutral-400">
                        {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-extrabold">
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-dashed border-neutral-200 pt-3 text-xs">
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
                <div className="flex justify-between pt-1 text-sm font-extrabold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Sticky Place Order bar */}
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
              onClick={handlePlaceOrder}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F1035] text-sm font-bold text-white transition active:scale-[0.98]"
            >
              <Lock className="h-4 w-4" />
              Place Order
            </button>
          </div>
        </div>
      )}

      <BottomNavbar />
    </div>
  );
}
