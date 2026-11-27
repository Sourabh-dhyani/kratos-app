import React from "react";
import { Compass, Home, ShoppingBag, User, Zap } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function BottomNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const NAV_ITEMS = [
    { label: "Home", path: "/home", icon: Home },
    { label: "Explore", path: "/explore", icon: Compass },
    { label: "Fit Guide", path: "/fit-guide", icon: Zap },
    { label: "Orders", path: "/orders", icon: ShoppingBag },
    { label: "Profile", path: "/profile", icon: User },
  ];

  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-20 border-t border-neutral-200 bg-white/95 backdrop-blur-md px-4 pt-2 pb-4 shadow-sm"
    >
      <div className="mx-auto flex max-w-md items-center justify-between">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1 transition ${
                isActive ? "text-primary scale-105" : "text-neutral-400 hover:text-neutral-600"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className={`text-[10px] ${isActive ? "font-bold" : "font-medium"}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
