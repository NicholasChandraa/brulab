"use client";

import { motion } from "framer-motion";
import { Coffee, MapPin, Clock, ExternalLink } from "lucide-react";
import { InstagramIcon, TikTokIcon, GrabIcon, GoFoodIcon } from "./BrandIcons";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/brulab.co?igsh=MXN2d2g0ZjU5dGF0MA==",
    icon: InstagramIcon,
    hoverColor: "#E1306C",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@brulab.co?_t=ZS-8uAh9Wlupx2&_r=1",
    icon: TikTokIcon,
    hoverColor: "#010101",
  },
];

const orderLinks = [
  {
    label: "Grab",
    href: "https://r.grab.com/g/6-20250223_183215_6AC4B52D188A43EE8D9283EA5417E5EC_MEXMPS-6-C64YHE4FCX2DTA",
    icon: GrabIcon,
    color: "#00B14F",
  },
  {
    label: "GoFood",
    href: "https://gofood.link/a/NNXGtg7",
    icon: GoFoodIcon,
    color: "#EE2737",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Divider wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1200 60" className="w-full" aria-hidden="true" preserveAspectRatio="none">
          <path d="M0,40 C300,80 900,0 1200,40 L1200,60 L0,60 Z" fill="rgba(74,55,40,0.08)" />
        </svg>
      </div>

      <div className="glass-warm border-t border-mocha/8 py-16 px-5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {/* ── Brand ── */}
          <div className="flex flex-col gap-4 sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-caramel text-white">
                <Coffee size={15} strokeWidth={2.5} />
              </span>
              <span className="text-xl text-espresso font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
                Bru Lab
              </span>
            </div>
            <p className="text-sm leading-relaxed text-mocha/70 max-w-xs">
              Sentuhan Presisi, Sensasi Kopi Sejati. Specialty coffee artisan
              dengan kehangatan yang tak tertandingi.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 mt-1 flex-wrap">
              {socialLinks.map(({ label, href, icon: Icon, hoverColor }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} Bru Lab`}
                  className="group w-9 h-9 rounded-full glass-warm shadow-neumorphic-sm flex items-center justify-center text-mocha transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
                  style={{ "--hover-color": hoverColor } as React.CSSProperties}
                  onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Navigation ── */}
          <div>
            <h3 className="text-xs font-bold text-espresso mb-5 uppercase tracking-[0.15em]">
              Navigasi
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Menu Kami", href: "#full-menu" },
                { label: "Tentang Kami", href: "#about" },
                { label: "Fasilitas", href: "#info" },
                { label: "FAQ", href: "#faq" },
                { label: "Ulasan", href: "#reviews" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-mocha/65 hover:text-caramel transition-colors duration-200 cursor-pointer"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Order Online ── */}
          <div>
            <h3 className="text-xs font-bold text-espresso mb-5 uppercase tracking-[0.15em]">
              Pesan Online
            </h3>
            <div className="flex flex-col gap-3">
              {orderLinks.map(({ label, href, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full glass-warm shadow-neumorphic-sm text-sm font-semibold text-espresso hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
                >
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                  <ExternalLink
                    size={11}
                    className="ml-auto opacity-0 group-hover:opacity-50 transition-opacity"
                    style={{ color }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* ── Find Us ── */}
          <div>
            <h3 className="text-xs font-bold text-espresso mb-5 uppercase tracking-[0.15em]">
              Temukan Kami
            </h3>
            <div className="flex flex-col gap-4">
              <a
                href="https://www.google.com/maps?cid=15623120091397780815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group cursor-pointer"
                aria-label="Buka lokasi di Google Maps"
              >
                <MapPin size={15} className="text-caramel mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-sm text-mocha/65 leading-relaxed group-hover:text-caramel transition-colors duration-200">
                  Lihat di Google Maps
                  <ExternalLink size={10} className="inline ml-1 opacity-50" />
                </span>
              </a>
              <div className="flex items-start gap-3">
                <Clock size={15} className="text-caramel mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-mocha/65 leading-relaxed">
                    Buka Setiap Hari
                  </p>
                  <p className="text-sm font-semibold text-espresso">
                    06.00 – 02.00 WIB
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto mt-12 pt-8 border-t border-mocha/10 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <p className="text-xs text-mocha/40">
            © {new Date().getFullYear()} Bru Lab. Crafted with precision &amp; warmth.
          </p>
          <div className="flex items-center gap-3 text-xs text-mocha/35">
            <a
              href="https://www.instagram.com/brulab.co?igsh=MXN2d2g0ZjU5dGF0MA=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-caramel transition-colors cursor-pointer"
            >
              @brulab.co
            </a>
            <span>·</span>
            <a
              href="https://www.tiktok.com/@brulab.co?_t=ZS-8uAh9Wlupx2&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-caramel transition-colors cursor-pointer"
            >
              @brulab.co
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
