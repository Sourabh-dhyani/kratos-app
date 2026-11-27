import React, { useState } from "react";
import { Footprints, ArrowRight, CheckCircle2, RotateCcw, Zap } from "lucide-react";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const ARCH_TYPES = [
  {
    id: "low",
    name: "Low Arch / Flat Foot",
    desc: "Flexible feet requiring structured arch support and heel stability.",
  },
  {
    id: "neutral",
    name: "Medium / Neutral Arch",
    desc: "Balanced pronation requiring dynamic shock absorption.",
  },
  {
    id: "high",
    name: "High Rigid Arch",
    desc: "Rigid arches needing maximum cushion and pressure dispersal.",
  },
];

const ACTIVITIES = [
  { id: "running", name: "Road Running & Marathons" },
  { id: "court", name: "Court Sports (Basketball, Tennis)" },
  { id: "everyday", name: "All-Day Standing & Walking" },
  { id: "recovery", name: "Recovery & Joint Relief" },
];

export default function FitGuide() {
  const { products, addToCart } = useCart();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [selectedArch, setSelectedArch] = useState("neutral");
  const [selectedActivity, setSelectedActivity] = useState("running");

  // Determine recommended product based on choices
  let recommendedProduct = products[0]; // Kratos Carbon Pro default
  if (selectedActivity === "court") recommendedProduct = products[2]; // Court Grip
  if (selectedActivity === "recovery") recommendedProduct = products[3]; // Cloud Recover
  if (selectedActivity === "everyday") recommendedProduct = products[4]; // All-Day Flex

  return (
    <div className="min-h-full bg-white font-sans text-[#0F1035] pb-24">
      <Navbar />

      <main className="px-4 pt-[68px] md:pt-[102px] space-y-6">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">
            <Zap className="h-3.5 w-3.5" />
            30-Second Fit Finder
          </div>
          <h1 className="mt-2 text-xl font-extrabold tracking-tight text-[#0F1035]">
            Match Your Arch & Gait
          </h1>
          <p className="mt-0.5 text-xs text-neutral-500">
            Engineered biomechanical match for your specific stride.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                s <= step ? "bg-primary" : "bg-neutral-200"
              }`}
            />
          ))}
        </div>

        {/* Step 1: Arch Type */}
        {step === 1 && (
          <section className="space-y-4">
            <h2 className="text-sm font-bold text-[#0F1035]">
              Step 1: What is your foot arch profile?
            </h2>
            <div className="space-y-2.5">
              {ARCH_TYPES.map((arch) => (
                <button
                  key={arch.id}
                  type="button"
                  onClick={() => setSelectedArch(arch.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition ${
                    selectedArch === arch.id
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-neutral-200 bg-white hover:bg-neutral-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#0F1035]">
                      {arch.name}
                    </span>
                    {selectedArch === arch.id && (
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-neutral-500 leading-relaxed">
                    {arch.desc}
                  </p>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-white shadow-md active:scale-95 transition"
            >
              Continue to Sport
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>
        )}

        {/* Step 2: Activity */}
        {step === 2 && (
          <section className="space-y-4">
            <h2 className="text-sm font-bold text-[#0F1035]">
              Step 2: What is your primary activity?
            </h2>
            <div className="space-y-2.5">
              {ACTIVITIES.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => setSelectedActivity(act.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition ${
                    selectedActivity === act.id
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-neutral-200 bg-white hover:bg-neutral-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#0F1035]">
                      {act.name}
                    </span>
                    {selectedActivity === act.id && (
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex h-11 w-1/3 items-center justify-center rounded-xl border border-neutral-200 bg-white text-xs font-semibold text-neutral-600"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-white shadow-md active:scale-95 transition"
              >
                Analyze Match
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {/* Step 3: Result */}
        {step === 3 && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-center">
              <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                100% Biomechanical Match Found
              </span>
              <h3 className="mt-2 text-lg font-extrabold text-[#0F1035]">
                {recommendedProduct.name}
              </h3>
              <p className="mt-1 text-xs text-neutral-600">
                Optimized for {selectedArch} arch support and {selectedActivity}.
              </p>
            </div>

            {/* Product Card */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 space-y-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-neutral-100">
                <img
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase text-primary">
                    {recommendedProduct.tag}
                  </span>
                  <h4 className="text-base font-extrabold text-[#0F1035]">
                    {recommendedProduct.name}
                  </h4>
                </div>
                <span className="text-lg font-black text-[#0F1035]">
                  ${recommendedProduct.price}
                </span>
              </div>

              <p className="text-xs text-neutral-500 leading-relaxed">
                {recommendedProduct.description}
              </p>

              <button
                type="button"
                onClick={() => {
                  addToCart(recommendedProduct);
                  navigate("/cart");
                }}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-white shadow-md hover:bg-orange-600 transition active:scale-95"
              >
                Add Match to Cart (${recommendedProduct.price})
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-[#0F1035]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Retake Fit Finder
            </button>
          </section>
        )}
      </main>

      <BottomNavbar />
    </div>
  );
}
