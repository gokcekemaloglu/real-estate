import React from "react";
import gorkemOfisImg from "../../assets/gorkem-emlak-ofis.png"

const AboutShowcase = () => {
  return (
    <div className="relative group">
      {/* Elegant outer border framing effect */}
      <div className="absolute -inset-4 border border-brand-gold/20 dark:border-brand-gold/10 tranneutral-x-2 tranneutral-y-2 group-hover:tranneutral-x-0 group-hover:tranneutral-y-0 transition-transform duration-500"></div>

      {/* Main Premium Architecture Image Placeholder */}
      <div className="relative h-100 md:h-125 w-full bg-neutral-200 dark:bg-neutral-900 overflow-hidden shadow-2xl">
        <img
          src={gorkemOfisImg}
          alt="Luxury Real Estate Estate Architecture Office"
          className="w-full h-full object-cover grayscale-30 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-linear-to-t from-brand-dark/40 to-transparent"></div>
      </div>

      {/* Decorative Tiny Floating Banner */}
      <div className="absolute -bottom-6 -left-6 bg-white dark:bg-neutral-900 p-4 border border-neutral-200 dark:border-neutral-800 shadow-xl hidden sm:block">
        <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold block font-semibold">
          Merkez Ofis
        </span>
        <span className="text-xs font-light text-neutral-600 dark:text-neutral-400">
          Seyhan, Adana (2002'den Beri)
        </span>
      </div>
    </div>
  );
};

export default AboutShowcase;
