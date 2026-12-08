import React from "react";
import {
  User,
  ShieldCheck,
  Heart,
  ShoppingBag,
  Settings,
  LogOut,
  ChevronRight,
  ChevronLeft,
  MapPin,
  CreditCard,
  Headphones,
  Ruler,
  Pencil,
  Package,
  Sparkles,
  Footprints,
  ArrowUpRight,
} from "lucide-react";

import Navbar from "../components/Navbar";
import BottomNavbar from "../components/BottomNavbar";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  // Mock user data
  const user = {
    name: "Alex Morgan",
    email: "alex.runner@kratos.com",
    initials: "AM",
    shoeSize: "10.5 US",
    archType: "Neutral",
    fitStatus: "Completed",
  };

  const quickActions = [
    {
      label: "My Orders",
      icon: ShoppingBag,
      path: "/orders",
      bg: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      label: "Wishlist",
      icon: Heart,
      path: "/wishlist",
      bg: "bg-rose-50",
      color: "text-rose-500",
    },
    {
      label: "Fit Guide",
      icon: Footprints,
      path: "/fit-guide",
      bg: "bg-violet-50",
      color: "text-violet-600",
    },
  ];

  const accountOptions = [
    {
      label: "Personal Information",
      icon: User,
      path: "/personal-info",
    },
    {
      label: "Saved Addresses",
      icon: MapPin,
      path: "/addresses",
    },
    {
      label: "Payment Methods",
      icon: CreditCard,
      path: "/payment-methods",
    },
    {
      label: "Settings",
      icon: Settings,
      path: "/settings",
    },
  ];

  const supportOptions = [
    {
      label: "Help & Support",
      icon: Headphones,
      path: "/support",
    },
    {
      label: "Size & Fit Guide",
      icon: Ruler,
      path: "/fit-guide",
    },
  ];

  const MenuItem = ({ icon: Icon, label, onClick }) => (
    <button
      type="button"
      onClick={onClick}
      className="
        group flex w-full items-center justify-between
        px-4 py-4
        transition-colors duration-200
        hover:bg-neutral-50
        active:bg-neutral-100
      "
    >
      <div className="flex items-center gap-3.5">
        <div
          className="
            flex h-9 w-9 items-center justify-center
            rounded-xl bg-[#F5F6F8]
            transition-colors group-hover:bg-white
          "
        >
          <Icon
            size={18}
            strokeWidth={1.8}
            className="text-[#52556B]"
          />
        </div>

        <span className="text-[13px] font-semibold text-[#17182F]">
          {label}
        </span>
      </div>

      <ChevronRight
        size={17}
        className="
          text-neutral-300
          transition-transform duration-200
          group-hover:translate-x-1
        "
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FB] font-sans text-[#0F1035]">
      <Navbar />

      <main
        className="
          mx-auto w-full max-w-2xl
          space-y-6 px-4
          pt-[80px] pb-36
          md:px-6 md:pt-[110px]
        "
      >
        {/* PAGE HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[26px] font-extrabold tracking-tight text-[#0F1035]">
              My Profile
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate("/settings")}
            aria-label="Open settings"
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full border border-neutral-200
              bg-white shadow-sm
              transition-all hover:bg-neutral-50
              active:scale-95
            "
          >
            <Settings size={19} strokeWidth={1.8} />
          </button>
        </div>

        {/* PROFILE CARD */}
        <section
          className="
            relative overflow-hidden
            rounded-[24px]
            bg-[#11122E]
            p-5 text-white
            shadow-[0_10px_30px_rgba(15,16,53,0.12)]
          "
        >
          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-20 right-10 h-44 w-44 rounded-full bg-white/[0.03]" />

          <div className="relative z-10">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div
                className="
                  flex h-[62px] w-[62px] shrink-0
                  items-center justify-center
                  rounded-2xl
                  border border-white/20
                  bg-white/15
                  text-xl font-black
                  shadow-inner
                "
              >
                {user.initials}
              </div>

              {/* User Details */}
              <div className="min-w-0 flex-1 pt-0.5">
                <h2 className="truncate text-lg font-bold tracking-tight">
                  {user.name}
                </h2>

                <p className="mt-0.5 truncate text-xs text-white/55">
                  {user.email}
                </p>  
              </div>

              {/* Edit Button */}
              <button
                type="button"
                onClick={() => navigate("/personal-info")}
                aria-label="Edit profile"
                className="
                  flex h-9 w-9 shrink-0
                  items-center justify-center
                  rounded-full
                  border border-white/15
                  bg-white/10
                  transition-colors hover:bg-white/20
                "
              >
                <Pencil size={15} />
              </button>
            </div>

            {/* Divider */}
            <div className="my-5 h-px bg-white/10" />

          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#0F1035]">
              Quick Access
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => navigate(action.path)}
                  className="
                    flex min-w-0 flex-col items-center
                    rounded-[20px]
                    border border-neutral-100
                    bg-white
                    px-2 py-4
                    text-center
                    shadow-[0_3px_12px_rgba(0,0,0,0.025)]
                    transition-all duration-200
                    hover:-translate-y-1
                    hover:shadow-md
                    active:scale-95
                  "
                >
                  <div
                    className={`
                      mb-3 flex h-12 w-12
                      items-center justify-center
                      rounded-2xl
                      ${action.bg}
                    `}
                  >
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className={action.color}
                    />
                  </div>

                  <span className="text-xs font-bold text-[#17182F]">
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ATHLETIC FIT PROFILE */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-[15px] font-bold text-[#0F1035]">
                Your Fit Profile
              </h2>

              <p className="mt-0.5 text-[11px] text-neutral-400">
                Personalized for your performance
              </p>
            </div>
          </div>

          <div
            className="
              overflow-hidden rounded-[22px]
              border border-neutral-100
              bg-white
              p-4
              shadow-[0_3px_12px_rgba(0,0,0,0.025)]
            "
          >
            {/* Fit Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F7F8FA] p-3.5">
                <div className="mb-2 flex items-center gap-2 text-neutral-400">
                  <Ruler size={14} />
                  <span className="text-[10px] font-medium">
                    Shoe Size
                  </span>
                </div>

                <p className="text-sm font-extrabold text-[#0F1035]">
                  {user.shoeSize}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F8FA] p-3.5">
                <div className="mb-2 flex items-center gap-2 text-neutral-400">
                  <Footprints size={14} />
                  <span className="text-[10px] font-medium">
                    Arch Type
                  </span>
                </div>

                <p className="text-sm font-extrabold text-[#0F1035]">
                  {user.archType}
                </p>
              </div>
            </div>
        
          </div>
        </section>

        {/* ACCOUNT SETTINGS */}
        <section>
          <h2 className="mb-3 text-[15px] font-bold text-[#0F1035]">
            Account
          </h2>

          <div
            className="
              divide-y divide-neutral-100
              overflow-hidden
              rounded-[22px]
              border border-neutral-100
              bg-white
              shadow-[0_3px_12px_rgba(0,0,0,0.025)]
            "
          >
            {accountOptions.map((option) => (
              <MenuItem
                key={option.label}
                icon={option.icon}
                label={option.label}
                onClick={() => navigate(option.path)}
              />
            ))}
          </div>
        </section>

        {/* HELP & SUPPORT */}
        <section>
          <h2 className="mb-3 text-[15px] font-bold text-[#0F1035]">
            Help & Support
          </h2>

          <div
            className="
              divide-y divide-neutral-100
              overflow-hidden
              rounded-[22px]
              border border-neutral-100
              bg-white
              shadow-[0_3px_12px_rgba(0,0,0,0.025)]
            "
          >
            {supportOptions.map((option) => (
              <MenuItem
                key={option.label}
                icon={option.icon}
                label={option.label}
                onClick={() => navigate(option.path)}
              />
            ))}
          </div>
        </section>

        {/* LOGOUT */}
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="
            flex w-full items-center justify-between
            rounded-[18px]
            border border-red-100
            bg-red-50/60
            px-4 py-4
            transition-colors
            hover:bg-red-50
          "
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-100">
              <LogOut size={18} className="text-red-500" />
            </div>

            <span className="text-[13px] font-bold text-red-500">
              Sign Out
            </span>
          </div>

          <ChevronRight size={17} className="text-red-300" />
        </button>

        {/* FOOTER */}
        <div className="pb-4 text-center">
          <p className="text-[11px] font-black tracking-[0.25em] text-[#0F1035]/30">
            KRATOS
          </p>

          <p className="mt-1 text-[10px] text-neutral-400">
            Made for movement.
          </p>

          <p className="mt-2 text-[10px] text-neutral-300">
            Version 1.0.0
          </p>
        </div>
      </main>

      <BottomNavbar />
    </div>
  );
}