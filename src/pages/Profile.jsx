import React from "react";
import { User, ShieldCheck, Heart, ShoppingBag, Settings, LogOut, ChevronRight } from "lucide-react";
import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-full bg-white font-sans text-[#0F1035] pb-24">
      <Navbar />

      <main className="px-4 pt-[68px] md:pt-[102px] space-y-5">
        {/* Profile Card */}
        <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-[#F7F8FA] p-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-black text-xl text-white shadow-sm">
            AM
          </div>
          <div className="flex-1">
            <h1 className="text-base font-extrabold text-[#0F1035]">
              Alex Morgan
            </h1>
            <p className="text-xs text-neutral-500">alex.runner@kratos.com</p>
            <span className="mt-1 inline-block rounded-md bg-black px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
              Kratos Pro Athlete
            </span>
          </div>
        </div>

        {/* Athletic Foot & Gait Profile */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            Athletic Stride Profile
          </h2>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-[#F7F8FA] p-2.5">
              <span className="text-neutral-500">Shoe Size</span>
              <p className="font-bold text-[#0F1035] mt-0.5">10.5 US (44 EU)</p>
            </div>
            <div className="rounded-xl bg-[#F7F8FA] p-2.5">
              <span className="text-neutral-500">Arch Type</span>
              <p className="font-bold text-[#0F1035] mt-0.5">Medium / Neutral</p>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="rounded-2xl border border-neutral-200 bg-white divide-y divide-neutral-100 overflow-hidden">
          <button
            type="button"
            onClick={() => navigate("/orders")}
            className="flex w-full items-center justify-between p-3.5 text-xs font-semibold hover:bg-neutral-50"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-4 w-4 text-neutral-500" />
              <span>Orders & Shipping</span>
            </div>
            <ChevronRight className="h-4 w-4 text-neutral-400" />
          </button>

          <button
            type="button"
            onClick={() => navigate("/wishlist")}
            className="flex w-full items-center justify-between p-3.5 text-xs font-semibold hover:bg-neutral-50"
          >
            <div className="flex items-center gap-3">
              <Heart className="h-4 w-4 text-neutral-500" />
              <span>Saved Insoles</span>
            </div>
            <ChevronRight className="h-4 w-4 text-neutral-400" />
          </button>

          <button
            type="button"
            onClick={() => navigate("/fit-guide")}
            className="flex w-full items-center justify-between p-3.5 text-xs font-semibold hover:bg-neutral-50"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 text-neutral-500" />
              <span>Recalibrate Fit Profile</span>
            </div>
            <ChevronRight className="h-4 w-4 text-neutral-400" />
          </button>

          <button
            type="button"
            onClick={() => {
              navigate("/login");
            }}
            className="flex w-full items-center justify-between p-3.5 text-xs font-semibold text-red-600 hover:bg-red-50"
          >
            <div className="flex items-center gap-3">
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </div>
            <ChevronRight className="h-4 w-4 text-red-400" />
          </button>
        </div>
      </main>

      <BottomNavbar />
    </div>
  );
}
