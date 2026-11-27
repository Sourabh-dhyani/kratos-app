import { User, Heart, ShoppingBag, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full bg-white px-4 pt-3 pb-2 flex items-center justify-between">
      {/* Left: Profile Avatar */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label="Profile"
          className="w-10 h-10 rounded-full bg-[#ECEEF5] flex items-center justify-center text-[#5A607F] shrink-0"
        >
          <User className="w-5 h-5 fill-current" />
        </button>
      </div>

      {/* Right: Wishlist + Cart + Menu */}
      <div className="flex items-center gap-3.5 text-[#0F1035]">
        <button type="button" aria-label="Wishlist">
          <Heart className="w-5 h-5 stroke-[1.75]" />
        </button>

        <button type="button" aria-label="Cart, 2 items" className="relative">
          <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
          <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[9px] font-bold leading-none text-white">
            2
          </span>
        </button>

        <button type="button" aria-label="Menu">
          <Menu className="w-5 h-5 stroke-[1.75]" />
        </button>
      </div>
    </header>
  );
}
