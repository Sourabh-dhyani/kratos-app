import { Compass, Home, ShoppingBag, User, Zap } from "lucide-react";

export default function BottomNavbar() {
  return (
    <nav
      aria-label="Bottom Navigation"
      className="fixed bottom-0 left-0 right-0 z-20 border-t border-neutral-200 bg-white px-6 py-2.5"
    >
      <div className="mx-auto flex max-w-md items-center justify-between">
        <button
          type="button"
          className="flex flex-col items-center gap-1 text-[#E11D48]"
        >
          <Home className="h-5 w-5" />
          <span className="text-[10px] font-bold">Home</span>
        </button>

        <button
          type="button"
          className="flex flex-col items-center gap-1 text-neutral-400"
        >
          <Compass className="h-5 w-5" />
          <span className="text-[10px] font-medium">Explore</span>
        </button>

        <button
          type="button"
          className="flex flex-col items-center gap-1 text-neutral-400"
        >
          <Zap className="h-5 w-5" />
          <span className="text-[10px] font-medium">Fit Guide</span>
        </button>

        <button
          type="button"
          className="flex flex-col items-center gap-1 text-neutral-400"
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-[10px] font-medium">Orders</span>
        </button>

        <button
          type="button"
          className="flex flex-col items-center gap-1 text-neutral-400"
        >
          <User className="h-5 w-5" />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </nav>
  );
}
