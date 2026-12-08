import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import {
  Wifi,
  Battery,
  Signal,
  Sparkles,
} from "lucide-react";

export default function IPhoneWrapper({ children }) {
  const location = useLocation();
  const lenisRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  const scrollContentRef = useRef(null);

  const [isIslandExpanded, setIsIslandExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [scale, setScale] = useState(1);
  const [isMobileScreen, setIsMobileScreen] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  // Detect screen size: If mobile (< 768px), disable mockup completely
  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setIsMobileScreen(isMobile);

      if (isMobile) {
        setScale(1);
        return;
      }

      // Auto-scale on desktop/laptop so the iPhone is never cut off
      const availableHeight = window.innerHeight - 36;
      if (availableHeight < 890) {
        setScale(Math.max(0.68, Math.min(1, availableHeight / 890)));
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update time for the status bar on desktop frame
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      setCurrentTime(`${hours % 12 || 12}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // Determine if active page has a dark background (StarterPage has black background)
  const isDarkPage = location.pathname === "/";

  useEffect(() => {
    const wrapper = isMobileScreen ? window : scrollWrapperRef.current;
    const content = isMobileScreen
      ? document.documentElement
      : scrollContentRef.current;

    if (!wrapper || !content) return undefined;

    const lenis = new Lenis({
      wrapper,
      content,
      eventsTarget: wrapper,
      smoothWheel: true,
      allowNestedScroll: true,
      autoRaf: true,
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isMobileScreen]);

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [location.pathname]);

  // Toggle dynamic island animation
  const handleIslandClick = (e) => {
    e.stopPropagation();
    setIsIslandExpanded((prev) => !prev);
  };

  // Pure native responsive mobile view: NO transforms, NO wrapper container
  // This guarantees `position: fixed` headers and footers lock directly to the viewport!
  if (isMobileScreen) {
    return (
      <div className="w-full min-h-dvh bg-white text-[#0F1035] overflow-x-hidden">
        {children}
      </div>
    );
  }

  // Desktop view: Realistic iPhone 16 Pro Mockup Frame
  return (
    <div className="relative min-h-screen w-full flex items-start justify-center overflow-x-hidden bg-white py-6">
      {/* iPhone Mockup Frame Container with auto-scaling */}
      <div
        className="relative flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
          marginBottom: scale < 1 ? `-${(1 - scale) * 890}px` : "0px",
        }}
      >
        {/* Physical Hardware Buttons on Left Side */}
        <div className="absolute -left-[4.5px] top-[115px] h-8 w-[4.5px] rounded-l-[3px] bg-[#252528] shadow-sm" />
        <div className="absolute -left-[4.5px] top-[160px] h-12 w-[4.5px] rounded-l-[3px] bg-[#252528] shadow-sm" />
        <div className="absolute -left-[4.5px] top-[225px] h-12 w-[4.5px] rounded-l-[3px] bg-[#252528] shadow-sm" />

        {/* Physical Hardware Power Button on Right Side */}
        <div className="absolute -right-[4.5px] top-[175px] h-16 w-[4.5px] rounded-r-[3px] bg-[#252528] shadow-sm" />

        {/* Outer Titanium Chassis */}
        <div
          className="relative rounded-[56px] border-[5px] border-[#252528] bg-[#0c0d10] p-[8px]"
          style={{
            boxShadow:
              "0 0 0 1px rgba(0,0,0,0.08), 0 25px 60px -15px rgba(0,0,0,0.3), 0 10px 25px -5px rgba(0,0,0,0.12)",
          }}
        >
          {/* Inner Matte Bezel */}
          <div
            className="relative h-[852px] w-[393px] overflow-hidden rounded-[46px] border-[3px] border-[#151517] bg-black"
            style={{
              // transform creates a containing block on desktop so fixed children stay inside the mockup
              transform: "translateZ(0)",
            }}
          >
            {/* iOS Status Bar */}
            <div
              className={`absolute top-0 left-0 right-0 z-40 flex h-11 items-center justify-between px-7 text-xs font-semibold tracking-tight select-none pointer-events-none transition-colors duration-200 ${
                isDarkPage ? "text-white" : "text-[#0F1035]"
              }`}
            >
              {/* Left: Clock */}
              <span className="text-[14px] font-bold tracking-tight">
                {currentTime || "9:41"}
              </span>

              {/* Right: Signal, 5G, Battery */}
              <div className="flex items-center gap-1.5 pt-0.5">
                <Signal className="h-3.5 w-3.5 fill-current" />
                <span className="text-[10px] font-extrabold tracking-tighter">
                  5G
                </span>
                <Wifi className="h-3.5 w-3.5" />
                <div className="relative flex items-center">
                  <Battery className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Dynamic Island */}
            <div
              onClick={handleIslandClick}
              className={`absolute top-2.5 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between bg-black text-white shadow-2xl transition-all duration-300 ease-out cursor-pointer ${
                isIslandExpanded
                  ? "h-[74px] w-[350px] rounded-[34px] px-4 py-2"
                  : "h-[32px] w-[122px] rounded-full px-2.5 hover:scale-[1.04]"
              }`}
            >
              {isIslandExpanded ? (
                /* Expanded Dynamic Island view */
                <div className="flex w-full items-center justify-between select-none">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-md">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white tracking-wide">
                        Kratos Carbon Pro
                      </div>
                      <div className="text-[10px] text-neutral-400">
                        Propulsion Tuned • Active
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </div>
                </div>
              ) : (
                /* Compact Dynamic Island view */
                <div className="flex w-full items-center justify-between px-1 select-none">
                  {/* TrueDepth Camera Reflection */}
                  <div className="relative flex h-3 w-3 items-center justify-center rounded-full bg-[#050508] border border-white/10">
                    <div className="h-1 w-1 rounded-full bg-[#18233c]" />
                  </div>

                  {/* Micro Pulse / Sensor */}
                  <div className="flex items-center gap-1">
                    <div className="h-1 w-1 rounded-full bg-emerald-500/80 animate-pulse" />
                    <div className="h-2 w-2 rounded-full bg-[#0d0d12]" />
                  </div>
                </div>
              )}
            </div>

            {/* Screen Content Wrapper */}
            <div
              ref={scrollWrapperRef}
              className="relative h-full w-full overflow-y-auto no-scrollbar"
            >
              <div ref={scrollContentRef} className="min-h-full">
                {children}
              </div>
            </div>

            {/* iOS Bottom Home Indicator Bar */}
            <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-40">
              <div
                className={`h-1 w-32 rounded-full transition-colors duration-300 ${
                  isDarkPage ? "bg-white/60" : "bg-black/35"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
