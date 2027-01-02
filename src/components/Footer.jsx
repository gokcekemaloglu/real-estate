import React from "react";
import { Link } from "react-router-dom";
import {
  DIRECTIONS_URL,
  OFFICE_ADDRESS,
  PHONES,
  WHATSAPP_URL,
} from "../helper/companyInfo";
import Logo from "./Logo";

const FOOTER_LINKS = [
  { to: "/about", label: "Hakkımızda" },
  { to: "/properties", label: "İlanlarımız" },
  { to: "/contact", label: "İletişim" },
  { to: "/kvkk", label: "KVKK & Çerez Politikası" },
];

// Shared column layout so the title styles are written only once
const FooterColumn = ({ title, children }) => (
  <div className="flex flex-col gap-3 text-sm md:text-xs text-neutral-600 dark:text-neutral-400">
    <span className="text-xs md:text-[11px] uppercase tracking-[0.2em] text-neutral-800 dark:text-neutral-200 font-semibold">
      {title}
    </span>
    {children}
  </div>
);

const Footer = ({ isCompact = false }) => {
  return (
    <footer className={`w-full dark:bg-brand-dark border-t border-neutral-300 dark:border-neutral-800 ${isCompact ? "pt-0" : "pt-10"} pb-6 font-display transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {!isCompact && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-8 border-b border-neutral-300 dark:border-neutral-800">
            {/* Column 1: Brand Statement */}
            <div className="flex flex-col gap-3">
              <Logo className="h-8 self-start" />
              <p className="text-sm md:text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed max-w-sm">
                2002'den beri Adana'da, her bütçeye uygun ev, arsa ve iş yeri
                için güvenilir danışmanınız.
              </p>
            </div>
            {/* Column 2: Address */}
            <FooterColumn title="Adres">
              <address className="not-italic leading-relaxed">
                {OFFICE_ADDRESS.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={DIRECTIONS_URL}
                title="Yol Tarifi Al"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit py-1 text-brand-gold font-bold hover:underline"
              >
                Yol Tarifi Al
              </a>
            </FooterColumn>
            {/* Column 3: Phone Numbers */}
            <FooterColumn title="Telefon Numaraları">
              {PHONES.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  title={`Ara ${phone.display}`}
                  className="flex gap-1.5 w-fit py-1 hover:text-brand-gold transition-colors"
                >
                  <span>{phone.label}:</span>
                  <span className="font-medium text-brand-gold dark:text-amber-400">
                    {phone.display}
                  </span>
                </a>
              ))}
            </FooterColumn>
            {/* Column 4: WhatssApp */}
            <FooterColumn title="WhatsApp">
              <p className="text-sm md:text-xs text-neutral-600 dark:text-neutral-400 font-light leading-relaxed max-w-sm">
                WhatsApp üzerinden ilanlar hakkında bilgi almak için bize
                ulaşabilirsiniz.
              </p>
              <a
                href={WHATSAPP_URL}
                title="WhatsApp ile mesaj gönder"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ile mesaj gönder"
                className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:shadow-sm"
              >
                <svg
                  viewBox="0 0 32 32"
                  width="32"
                  height="32"
                  fill="white"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.646.86 5.09 2.316 7.07L4.9 27.1l5.19-1.36A11.93 11.93 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3zm0 21.6c-1.94 0-3.75-.56-5.28-1.53l-.38-.23-3.08.81.82-3-.25-.39A9.55 9.55 0 0 1 6.4 15c0-5.3 4.31-9.6 9.6-9.6 5.3 0 9.6 4.3 9.6 9.6 0 5.3-4.3 9.6-9.6 9.6zm5.27-7.19c-.29-.14-1.7-.84-1.96-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.21-.45-2.3-1.43-.85-.76-1.42-1.7-1.59-1.98-.17-.29-.02-.44.13-.58.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.55-.88-2.12-.23-.55-.46-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43 0 1.43 1.03 2.82 1.17 3.01.14.19 2.03 3.1 4.92 4.35.69.3 1.22.48 1.64.61.69.22 1.32.19 1.82.11.55-.08 1.7-.7 1.94-1.37.24-.67.24-1.24.17-1.37-.07-.12-.26-.19-.55-.33z" />
                </svg>
              </a>
            </FooterColumn>
          </div>
        )}
        {/* Bottom bar: Copyright Area and Site Links */}
        <div className="pt-4 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-[11px] text-neutral-500 dark:text-neutral-400 font-light">
          <p>
            © {new Date().getFullYear()} Görkem Emlak. Tüm Hakları Saklıdır.
          </p>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            {FOOTER_LINKS.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                title={label}
                className="hover:text-brand-gold py-1 transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </nav>
          <p>Tangent Studio 🐼 🐶 🐣</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
