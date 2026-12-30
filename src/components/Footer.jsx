import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full dark:bg-brand-dark border-t border-neutral-300 dark:border-neutral-800 pt-10 pb-6 font-display transition-colors duration-300">
      <div className=" mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-4 border-b border-neutral-300 dark:border-neutral-800">
          {/* Left Column: Brand Statement */}
          <div className="flex flex-col gap-3">
            <span className="text-sm uppercase tracking-[0.25em] text-neutral-900 dark:text-white font-serif font-light">
              Görkem{" "}
              <span className="text-brand-gold font-sans font-semibold">
                Emlak
              </span>
            </span>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-light leading-relaxed max-w-sm">
              Cemal Ciğer güvencesiyle, sıra dışı yaşam alanlarını ve en
              prestijli gayrimenkul portföylerini küresel standartlarda
              sunuyoruz.
            </p>
          </div>
          {/* Center Column: Contact info */}
          <div className="flex flex-col md:items-center">
            <div className="flex flex-col gap-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-800 dark:text-neutral-200 font-semibold">
                Telefon Numaraları
              </span>
              <div className="flex flex-col gap-2 text-xs text-neutral-500 dark:text-neutral-400 font-light">
                <a
                  href="tel:+905067931320"
                  className="hover:text-brand-gold transition-colors duration-200 flex items-center gap-1.5"
                >
                  <span>Cep:</span>
                  <span className="font-medium text-brand-gold dark:text-amber-400">
                    +90 (506) 793 1320
                  </span>
                </a>
                <a
                  href="tel:+903222264704"
                  className="hover:text-brand-gold transition-colors duration-200 flex items-center gap-1.5"
                >
                  <span>Ofis:</span>
                  <span className="font-medium text-brand-gold dark:text-amber-400">
                    +90 (322) 226 4704
                  </span>
                </a>
              </div>
            </div>
          </div>
          {/* Right Column: Quick Navigation */}
          <div className="flex flex-col md:items-end gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-300 font-medium">
              Kurumsal
            </span>
            <div className="flex flex-col items-start md:items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-light px-1">
              <Link
                to="/about"
                className="hover:text-brand-gold transition-colors duration-200 py-0.5"
              >
                Hakkımızda
              </Link>
              <Link
                to="/properties"
                className="hover:text-brand-gold transition-colors duration-200 py-0.5"
              >
                İlanlarımız
              </Link>
              <Link
                to="/contact"
                className="hover:text-brand-gold transition-colors duration-200 py-0.5"
              >
                İletişim
              </Link>
            </div>
          </div>
        </div>
        {/* Bottom Copyright Area */}
        <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-neutral-400 font-light">
          <p>
            © {new Date().getFullYear()} Görkem Emlak. Tüm Hakları Saklıdır.
          </p>
          <div className="flex items-center gap-4">
            {/* KVKK Aydınlatma ve Çerez Politikası metnine kalıcı erişim —
                banner sadece ilk ziyarette görünüp bir daha çıkmadığı için
                sonradan tekrar okumak isteyenler için bu link şart. */}
            <Link
              to="/kvkk"
              className="hover:text-brand-gold transition-colors duration-200"
            >
              KVKK &amp; Çerez Politikası
            </Link>
            <span className="tracking-wide text-neutral-500/60">
              Premium Showcase Architecture
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
