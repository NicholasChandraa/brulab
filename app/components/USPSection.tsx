"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";

export default function USPSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      id="about"
      className="relative py-32 px-5 overflow-hidden bg-gradient-to-b from-transparent to-[#F5EFE6]/30"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20">
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="flex-1 text-center md:text-left z-10"
        >
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-[#D97706] mb-5">
            Eksperimen Rasa, Tanpa Batas.
          </span>
          <h2
            className="text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.25] text-[#1A110D] mb-6"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Mengusung filosofi <span className="italic font-medium text-[#92400E]">BruBold. BruBetter.</span>, BruLab BSD bukanlah kedai kopi biasa. Kami adalah ruang kalibrasi.
          </h2>
          <p className="text-[clamp(1rem,1.5vw,1.1rem)] leading-relaxed text-[#4A3728]/80 mb-10">
            Di sinilah presisi bertemu dengan gairah. Mulai dari racikan klasik Kopi Brulab 01 hingga inovasi Gui Hua Latte, setiap cangkir adalah hasil eksperimen tanpa kompromi. Dari pagi hari hingga dini hari, kami menyediakan ruang hangat bagi warga BSD untuk meracik ide, tawa, dan cerita.
          </p>

          <a
            href="https://www.google.com/maps?cid=15623120091397780815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center justify-center gap-2.5
              px-8 py-4 rounded-full
              glass-warm text-[#1A110D] font-bold text-sm uppercase tracking-wide
              shadow-[8px_8px_20px_rgba(74,55,40,0.15),-5px_-5px_14px_rgba(255,248,240,0.8)]
              hover:shadow-[0_4px_24px_rgba(217,119,6,0.3)] hover:text-[#D97706]
              transition-all duration-400 hover:-translate-y-1 cursor-pointer
            "
          >
            <MapPin size={18} className="text-[#D97706]" />
            Temukan Lokasi Kami
          </a>
        </motion.div>

        {/* Right: Midnight Wood & Frosted Glass Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
          className="flex-1 w-full relative max-w-[260px] sm:max-w-sm md:max-w-none mx-auto"
        >
          {/* Main decorative glass container */}
          <div className="relative rounded-[2.5rem] aspect-square md:aspect-[4/5] shadow-neumorphic p-3 glass-warm group">
            {/* The image itself */}
            <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/menu-4.png"
                alt="BruLab BSD Vibe"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Dark wood gradient overlay to give that "Midnight Wood" feel */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D]/60 via-[#4A3728]/10 to-transparent mix-blend-multiply" />
            </div>

            {/* Floating glass badge */}
            <div className="absolute bottom-5 -left-3 md:-left-12 glass-warm shadow-[8px_8px_20px_rgba(74,55,40,0.15),-5px_-5px_14px_rgba(255,248,240,0.8)] rounded-xl md:rounded-2xl p-3 md:p-5 flex items-center gap-2.5 md:gap-4 animate-[float_6s_ease-in-out_infinite]">
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-[#D97706]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#D97706] font-bold text-sm md:text-xl">BSD</span>
              </div>
              <div>
                <p className="text-xs md:text-sm font-bold text-[#1A110D] mb-0.5">BruLab Space</p>
                <p className="text-[10px] md:text-xs text-[#4A3728]/70">Tempat meracik ide.</p>
              </div>
            </div>
            
            {/* Soft decorative glow */}
            <div className="pointer-events-none absolute top-1/4 -right-12 w-48 h-48 bg-[#D97706]/20 rounded-full blur-[50px] mix-blend-screen" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
