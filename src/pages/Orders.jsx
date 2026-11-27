import React from "react";
import { Package, Truck, CheckCircle2, ChevronRight, RotateCcw } from "lucide-react";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Orders() {
  const navigate = useNavigate();
  const { showToast } = useCart();

  return (
    <div className="min-h-full bg-white font-sans text-[#0F1035] pb-24">
      <Navbar />

      <main className="px-4 pt-[68px] md:pt-[102px] space-y-5">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-[#0F1035]">
            My Orders
          </h1>
          <p className="text-xs text-neutral-500">
            Track shipments and manage Kratos lifetime warranties.
          </p>
        </div>

        {/* Active Shipment Tracker */}
        <div className="rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
              <Truck className="h-3.5 w-3.5" />
              In Transit
            </span>
            <span className="text-xs font-semibold text-neutral-500">
              Est: Tomorrow
            </span>
          </div>

          <div className="flex items-center gap-3">
            <img
              src="/insole_carbon_pro.jpg"
              alt="Kratos Carbon Pro"
              className="h-14 w-14 rounded-xl object-cover border border-neutral-200"
            />
            <div className="flex-1">
              <h2 className="text-sm font-bold text-[#0F1035]">
                Kratos Carbon Pro
              </h2>
              <p className="text-xs text-neutral-500">
                Order #KR-9942 &bull; Size 10.5 US
              </p>
              <p className="text-xs font-bold text-primary">$79.00</p>
            </div>
          </div>

          {/* Progress Tracker */}
          <div className="pt-2">
            <div className="relative flex items-center justify-between text-[10px] font-semibold text-neutral-500 mb-1">
              <span className="text-[#0F1035]">Ordered</span>
              <span className="text-[#0F1035]">Shipped</span>
              <span>Delivered</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-neutral-200 overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-primary" />
            </div>
          </div>
        </div>

        {/* Past Orders */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold text-[#0F1035]">Past Orders</h2>

          <div className="rounded-2xl border border-neutral-200 bg-white p-3.5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#0F1035]">Order #KR-8120</span>
              <span className="text-emerald-600 font-semibold flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Delivered Nov 12
              </span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/insole_aero_lite.jpg"
                alt="Kratos Aero Lite"
                className="h-12 w-12 rounded-xl object-cover border border-neutral-200"
              />
              <div className="flex-1">
                <h3 className="text-sm font-bold text-[#0F1035]">
                  Kratos Aero Lite
                </h3>
                <p className="text-xs text-neutral-500">Size 10.5 US &bull; 1 Pair</p>
              </div>
            </div>

            <div className="flex gap-2 pt-1 border-t border-neutral-100">
              <button
                type="button"
                onClick={() => navigate("/explore")}
                className="flex-1 rounded-lg border border-neutral-200 py-1.5 text-xs font-bold text-[#0F1035] hover:bg-neutral-50"
              >
                Reorder
              </button>
              <button
                type="button"
                onClick={() => showToast("🛡️ Carbon Shield Warranty: 320 days active.")}
                className="flex-1 rounded-lg bg-neutral-100 py-1.5 text-xs font-bold text-[#0F1035] hover:bg-neutral-200 transition active:scale-95"
              >
                View Warranty
              </button>
            </div>
          </div>
        </section>
      </main>

      <BottomNavbar />
    </div>
  );
}
