"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Coffee, Menu, X, MapPin } from "lucide-react";
import { GrabIcon, GoFoodIcon } from "./BrandIcons";

const navLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Menu Favorit", href: "#menu" },
  { label: "Menu Lengkap", href: "#full-menu" },
  { label: "Tentang", href: "#about" },
  { label: "Ulasan", href: "#reviews" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop / Floating Navbar */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
      >
        <motion.nav
          animate={{
            paddingTop: scrolled ? "10px" : "14px",
            paddingBottom: scrolled ? "10px" : "14px",
            paddingLeft: scrolled ? "20px" : "24px",
            paddingRight: scrolled ? "20px" : "24px",
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="glass-warm shadow-neumorphic rounded-full flex items-center gap-6 w-full max-w-4xl"
        >
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 flex-shrink-0 cursor-pointer"
            aria-label="Bru Lab home"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#D97706] text-white shadow-sm">
              <Coffee size={16} strokeWidth={2.5} />
            </span>
            <span
              className="text-[#1A110D] font-bold tracking-tight text-lg"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Bru Lab
            </span>
          </a>

          {/* Nav links — hidden on md and below, flex on lg */}
          <ul className="hidden lg:flex items-center gap-6 flex-1 justify-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[#4A3728] text-sm font-semibold tracking-wide hover:text-[#D97706] transition-colors duration-200 cursor-pointer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Action Area */}
          <div className="hidden lg:flex items-center gap-3 ml-auto">
            <a
              href="https://maps.app.goo.gl/X9iFm1p1tFv2V3a88"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-[#4A3728] hover:bg-[#D97706]/10 hover:text-[#D97706] transition-colors cursor-pointer"
              aria-label="Lokasi"
            >
              <MapPin size={20} />
            </a>
            
            <div className="h-6 w-px bg-[#4A3728]/10"></div>
            
            <a
              href="#full-menu"
              className="
                inline-flex items-center gap-2
                px-6 py-2.5 rounded-full text-sm font-bold tracking-wide
                bg-[#D97706] text-white cursor-pointer
                transition-all duration-300
                hover:bg-[#92400E] hover:shadow-[0_0_20px_rgba(217,119,6,0.5)] hover:-translate-y-0.5
              "
            >
              Lihat Menu
            </a>
          </div>

          {/* Hamburger — mobile/tablet only */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden ml-auto p-2 rounded-full hover:bg-[#D97706]/10 hover:text-[#D97706] text-[#4A3728] transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.nav>
      </motion.header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-[95px] left-4 right-4 z-40 glass-warm shadow-neumorphic rounded-3xl p-6 lg:hidden max-h-[calc(100vh-100px)] overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              {/* Links */}
              <ul className="flex flex-col gap-2 border-b border-[#4A3728]/10 pb-6">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 px-4 rounded-2xl text-[#1A110D] font-bold text-lg hover:bg-[#D97706]/10 hover:text-[#D97706] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Order Links & Location */}
              <div className="flex flex-col gap-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#D97706] px-4">Pesan Delivery</p>
                <div className="grid grid-cols-2 gap-3 px-4">
                  <a
                    href="https://r.grab.com/g/6-20250223_183215_6AC4B52D188A43EE8D9283EA5417E5EC_MEXMPS-6-C64YHE4FCX2DTA"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/50 border border-white/40 shadow-sm text-sm font-semibold hover:bg-white transition-colors"
                  >
                    <GrabIcon className="w-5 h-5" />
                    Grab
                  </a>
                  <a
                    href="https://gofood.link/a/NNXGtg7"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/50 border border-white/40 shadow-sm text-sm font-semibold hover:bg-white transition-colors"
                  >
                    <GoFoodIcon className="w-5 h-5" />
                    GoFood
                  </a>
                </div>
              </div>

              <div className="px-4 mt-2">
                <a
                  href="https://maps.app.goo.gl/X9iFm1p1tFv2V3a88"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 py-3.5 px-5 rounded-2xl bg-[#1A110D] text-white font-semibold hover:bg-[#4A3728] transition-colors"
                >
                  <MapPin size={18} className="text-[#D97706]" />
                  Temukan Lokasi BruLab BSD
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
