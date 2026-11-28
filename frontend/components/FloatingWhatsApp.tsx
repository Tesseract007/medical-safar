"use client";

import { MessageCircle } from "lucide-react";

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "919122126891";

export default function FloatingWhatsApp() {

  function handleClick() {
    const url = `https://wa.me/${WA_NUMBER}?text=Hi!%20I%20am%20looking%20for%20premium%20NEET%20counseling.%20Can%20we%20connect%3F`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <button
      onClick={handleClick}
      aria-label="Talk to an expert on WhatsApp"
      className={[
        // Positioning — safe-area-inset pushes off iOS home indicator
        "fixed z-[100]",
        "bottom-[calc(2rem+env(safe-area-inset-bottom))]",
        "right-[calc(2rem+env(safe-area-inset-right))]",
        // Pill shape:
        //   Mobile (max-sm): always expanded so label is visible on touch devices
        //   Desktop: collapsed circle, expands on hover
        "group flex items-center gap-2 overflow-hidden",
        "h-14 max-w-xs sm:max-w-[3.5rem] sm:hover:max-w-xs",
        "rounded-full",
        "transition-[max-width,box-shadow] duration-300 ease-in-out",
        // WhatsApp green
        "bg-[#25D366] text-white",
        // Glow
        "shadow-[0_0_20px_rgba(37,211,102,0.4)]",
        "hover:shadow-[0_0_32px_rgba(37,211,102,0.6)]",
        // Focus
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
      ].join(" ")}
    >
      {/* Continuous outer glow pulse ring */}
      <span
        className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none"
        aria-hidden="true"
      />

      {/* Icon — always visible, fixed size */}
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        <MessageCircle className="h-6 w-6" strokeWidth={2} />
      </span>

      {/* Label — always visible on mobile; appears on hover for desktop */}
      <span className="relative whitespace-nowrap pr-5 text-sm font-semibold opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 delay-100 pointer-events-none">
        Talk to an Expert
      </span>
    </button>
  );
}
