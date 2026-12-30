import React from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
// Theme-specific hero backgrounds
import heroLight from "../../assets/herosection/Hero-bg-light.webp";
import heroDark from "../../assets/herosection/Hero-bg-dark.webp";

const HeroSection = () => {
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  return (
    <div className="relative min-h-135 mt-10 flex items-center justify-center bg-neutral-100 dark:bg-brand-dark overflow-hidden font-display transition-colors duration-300 pt-28 sm:pt-24 md:pt-9">
      {/* Background image follows the active theme */}
      <img
        src={isDarkMode ? heroDark : heroLight}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay keeps the text readable on top of the image */}
      <div className="absolute inset-0 bg-white/60 dark:bg-black/50"></div>
      {/* Background Geometric Line Effect - Fully uniform across layout boundaries */}
      <div className="absolute inset-0 opacity-[0.12] dark:opacity-15 bg-[linear-gradient(to_right,#b45309_1px,transparent_1px),linear-gradient(to_bottom,#b45309_1px,transparent_1px)] bg-size-[4rem_4rem]"></div>
      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
        <span className="text-[10px] md:text-[12px] uppercase tracking-[0.25em] text-brand-gold font-bold mb-3 block animate-fade-in">
          Adana'da Güvenilir Emlak Rehberiniz
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-neutral-900 dark:text-white mb-4 leading-tight max-w-3xl transition-colors duration-300">
          Geleceğiniz İçin En Doğru, <br />
          <span className="font-serif text-brand-gold dark:text-amber-400 font-normal">
            Uygun Fiyatlı Gayrimenkuller
          </span>
        </h1>
        <p className="text-sm md:text-md text-neutral-900 dark:text-neutral-400 max-w-lg font-light mb-8 leading-relaxed transition-colors duration-300">
          Görkem Emlak güvencesiyle bütçenizi zorlamayan, aileniz için en
          huzurlu daireleri, yatırımlık arsaları ve devren iş yeri fırsatlarını
          tek bir çatıda topladık.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            type="button"
            title="İlanları İncele"
            onClick={() => navigate("/properties")}
            className="btn-premium px-8 py-3 text-xs font-semibold cursor-pointer shadow-md hover:bg-amber-400 hover:text-black transition-all duration-300 hover:scale-105 dark:border dark:border-amber-400"
          >
            İlanları İncele
          </button>
          <button
            type="button"
            title="Bize Ulaşın"
            onClick={() => navigate("/contact")}
            className="px-8 py-3 text-xs font-semibold uppercase tracking-widest text-brand-dark hover:text-neutral-100 dark:text-neutral-300 border border-brand-dark dark:border-neutral-300 hover:border-brand-dark dark:hover:border-neutral-300 dark:hover:bg-neutral-300 dark:hover:text-brand-dark transition-all duration-300 cursor-pointer bg-neutral-100 hover:bg-brand-dark dark:bg-brand-dark hover:scale-105"
          >
            Bize Ulaşın
          </button>
        </div>
      </div>
      {/* Decorative Elegant Blur Gradients kept subtle */}
      <div className="absolute -bottom-48 -right-48 w-80 h-80 bg-brand-gold/5 blur-[100px] rounded-full"></div>
      <div className="absolute -top-48 -left-48 w-80 h-80 bg-amber-500/5 blur-[100px] rounded-full"></div>
    </div>
  );
};

export default HeroSection;
