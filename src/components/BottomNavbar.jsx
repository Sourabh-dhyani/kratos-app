import React from "react";
import { Compass, Home, ShoppingBag, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function BottomNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const NAV_ITEMS = [
    { label: "Home", path: "/home", icon: Home },
    { label: "Explore", path: "/explore", icon: Compass },
    { label: "Orders", path: "/orders", icon: ShoppingBag },
    { label: "Profile", path: "/profile", icon: User },
  ];

  return (
    <nav
      aria-label="Bottom Navigation"
      className="
        fixed bottom-5 left-1/2 z-50
        w-[calc(100%-32px)] max-w-sm
        -translate-x-1/2
        rounded-full
        border border-neutral-200/70
        bg-white/90
        px-3 py-2
        shadow-[0_8px_32px_rgba(0,0,0,0.12)]
        backdrop-blur-xl
      "
    >
      <div className="flex items-center justify-between gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              aria-current={isActive ? "page" : undefined}
              className={`
                relative flex flex-1 flex-col
                items-center justify-center
                gap-1 rounded-full
                px-2 py-2.5
                transition-all duration-300 ease-out
                active:scale-95
                ${
                  isActive
                    ? "bg-primary/10 text-primary scale-105"
                    : "text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                }
              `}
            >
              <Icon
                className={`
                  h-5 w-5
                  transition-all duration-300
                  ${isActive ? "stroke-[2.5]" : "stroke-[1.8]"}
                `}
              />

              <span
                className={`
                  text-[10px] leading-none
                  transition-all duration-300
                  ${isActive ? "font-semibold" : "font-medium"}
                `}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}