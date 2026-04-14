"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wifi,
  Zap,
  Wind,
  Cigarette,
  Car,
  Bike,
  Clock,
  MapPin,
  ExternalLink,
} from "lucide-react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const facilities = [
  {
    icon: Wifi,
    label: "Free Wi-Fi",
    desc: "Koneksi kencang untuk WFC seharian",
    color: "#D97706",
  },
  {
    icon: Zap,
    label: "Banyak Stopkontak",
    desc: "Charging spot di setiap sudut",
    color: "#D97706",
  },
  {
    icon: Wind,
    label: "Indoor AC",
    desc: "Non-smoking, sejuk & nyaman",
    color: "#D97706",
  },
  {
    icon: Cigarette,
    label: "Smoking Area",
    desc: "Semi-outdoor & outdoor tersedia",
    color: "#D97706",
  },
  {
    icon: Car,
    label: "Parkir Mobil",
    desc: "Area luas, mudah dijangkau",
    color: "#D97706",
  },
  {
    icon: Bike,
    label: "Parkir Motor",
    desc: "Kapasitas besar, aman",
    color: "#D97706",
  },
];

export default function InfoSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="info" className="py-24 px-5 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#D97706] mb-3">
            Info & Fasilitas
          </span>
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] leading-tight text-[#1A110D]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Semua yang Kamu Butuhkan
          </h2>
        </motion.div>

        {/* Jam Operasional — full-width prominent card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl bg-[#1A110D] px-6 py-7 sm:px-10 sm:py-9 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
        >
          {/* Subtle warm glow */}
          <div className="absolute -top-10 -left-10 w-56 h-56 rounded-full bg-[#D97706]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-56 h-56 rounded-full bg-[#92400E]/20 blur-3xl pointer-events-none" />

          <div className="relative flex items-center gap-4">
            <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#D97706]/15 flex-shrink-0">
              <Clock size={22} className="text-[#D97706]" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D97706]/70 mb-1">
                Jam Operasional
              </p>
              <p
                className="text-2xl sm:text-3xl text-white leading-tight"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                06.00 – 02.00 WIB
              </p>
            </div>
          </div>

          <div className="relative flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D97706]/15 border border-[#D97706]/25">
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
              <span className="text-sm font-semibold text-white/80">
                Buka Setiap Hari
              </span>
            </span>
          </div>
        </motion.div>

        {/* Facilities grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          {facilities.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.15 + i * 0.07 }}
                className="glass-warm shadow-neumorphic-sm rounded-2xl px-4 py-4 sm:px-5 sm:py-5 flex items-start gap-3 group"
              >
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#D97706]/10 flex-shrink-0 mt-0.5 group-hover:bg-[#D97706]/20 transition-colors duration-200">
                  <Icon size={17} className="text-[#D97706]" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#1A110D] leading-tight mb-0.5">
                    {f.label}
                  </p>
                  <p className="text-xs text-[#4A3728]/60 leading-snug">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Location card */}
        <motion.a
          href="https://www.google.com/maps?cid=15623120091397780815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.55 }}
          className="glass-warm shadow-neumorphic-sm rounded-2xl px-5 py-4 flex items-center gap-4 group hover:-translate-y-0.5 transition-transform duration-200 cursor-pointer"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-[#D97706]/10 flex-shrink-0 group-hover:bg-[#D97706]/20 transition-colors duration-200">
            <MapPin size={17} className="text-[#D97706]" strokeWidth={1.8} />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-[#1A110D] mb-0.5">Temukan Bru Lab</p>
            <p className="text-xs text-[#4A3728]/60">BSD — Buka di Google Maps</p>
          </div>
          <ExternalLink size={14} className="text-[#D97706]/50 group-hover:text-[#D97706] transition-colors duration-200 flex-shrink-0" />
        </motion.a>

      </div>
    </section>
  );
}
