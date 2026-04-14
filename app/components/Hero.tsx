"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { GrabIcon, GoFoodIcon } from "./BrandIcons";
import { useLightbox } from "./Lightbox";

const EASE_OUT_QUINT = [0.23, 1, 0.32, 1] as const;

/* ─── Animation variants ─── */
const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};

const maskReveal: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
  visible: {
    clipPath: "inset(0 0% 0 0)",
    opacity: 1,
    transition: { duration: 1, ease: EASE_OUT_QUINT },
  },
};

const slideUp: Variants = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, ease: EASE_OUT_QUINT },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

/* ─── Floating grain decoration ─── */
function GrainSvg() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.04] mix-blend-multiply"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  );
}

const heroImages = [{ src: "/hero-section.webp", alt: "Specialty coffee being carefully prepared at Bru Lab" }];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { open } = useLightbox();

  /* ── Cursor fluid effect — uses transform (GPU) not background (repaint) ── */
  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);
  // Low stiffness = slow, dreamy follow; won't overwhelm RAF
  const smoothX = useSpring(rawX, { stiffness: 30, damping: 20, mass: 1 });
  const smoothY = useSpring(rawY, { stiffness: 30, damping: 20, mass: 1 });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX - hero.getBoundingClientRect().left);
      rawY.set(e.clientY - hero.getBoundingClientRect().top);
    };
    // passive:true = no scroll-blocking
    hero.addEventListener("mousemove", handleMove, { passive: true });
    return () => hero.removeEventListener("mousemove", handleMove);
  }, [rawX, rawY]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-5"
      id="hero"
    >
      {/* Grain overlay */}
      <GrainSvg />

      {/* Cursor-driven warm glow — transform:translate (GPU, zero repaint) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-175 h-175 rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
          background:
            "radial-gradient(closest-side, rgba(217,119,6,0.18) 0%, rgba(217,119,6,0.06) 50%, transparent 100%)",
          willChange: "transform",
        }}
      />

      {/* Soft radial background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-20 w-96 h-96 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.35) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -right-20 w-80 h-80 rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(74,55,40,0.3) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* ── Content ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={fadeIn} className="mb-7">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-warm shadow-neumorphic-sm text-xs font-semibold text-[#D97706] tracking-wide uppercase">
            <Sparkles size={12} />
            Specialty Coffee Artisan
          </span>
        </motion.div>

        {/* Headline — mask-reveal line by line */}
        <div className="overflow-hidden mb-3">
          <motion.h1
            variants={maskReveal}
            className="text-[clamp(2.8rem,8vw,7rem)] leading-[1.05] tracking-tight text-[#1A110D]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Sentuhan Presisi,
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            variants={maskReveal}
            className="text-[clamp(2.8rem,8vw,7rem)] leading-[1.05] tracking-tight text-gradient-caramel"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Sensasi Kopi Sejati.
          </motion.h1>
        </div>

        {/* Sub-headline */}
        <motion.p
          variants={slideUp}
          className="max-w-xl text-[clamp(1rem,2.5vw,1.2rem)] leading-relaxed text-[#4A3728]/80 mb-10"
        >
          Nikmati mahakarya specialty coffee dengan kehangatan artisanal khas{" "}
          <span className="font-semibold text-[#4A3728]">Bru Lab.</span>
        </motion.p>

        {/* CTA row */}
        <motion.div
          variants={slideUp}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href="#menu"
            className="
              group relative inline-flex items-center gap-2.5
              px-8 py-4 rounded-full
              bg-[#D97706] text-white font-semibold text-base
              shadow-[0_4px_24px_rgba(217,119,6,0.4)]
              transition-all duration-300
              hover:bg-[#92400E] hover:shadow-[0_6px_32px_rgba(217,119,6,0.55)]
              hover:-translate-y-0.5
              cursor-pointer
            "
          >
            Lihat Menu Kami
            <ArrowDown
              size={16}
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>

          <a
            href="#about"
            className="
              inline-flex items-center gap-2
              px-6 py-3.5 rounded-full
              glass-warm shadow-neumorphic-sm
              text-[#4A3728] font-medium text-sm
              hover:shadow-[3px_3px_10px_rgba(74,55,40,0.2),-2px_-2px_8px_rgba(255,248,240,0.7)]
              hover:-translate-y-0.5
              transition-all duration-300 cursor-pointer
            "
          >
            Tentang Kami
          </a>
        </motion.div>

        {/* Order platform strip */}
        <motion.div
          variants={slideUp}
          className="flex flex-wrap items-center justify-center gap-3 mt-5"
        >
          <span className="text-xs text-mocha/45 font-medium tracking-wide">
            Pesan via
          </span>
          <a
            href="https://r.grab.com/g/6-20250223_183215_6AC4B52D188A43EE8D9283EA5417E5EC_MEXMPS-6-C64YHE4FCX2DTA"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2 px-4 py-2 rounded-full
              glass-warm shadow-neumorphic-sm
              text-sm font-semibold text-espresso
              hover:shadow-[0_0_14px_rgba(0,177,79,0.3)] hover:-translate-y-0.5
              transition-all duration-250 cursor-pointer
            "
            aria-label="Pesan di Grab"
          >
            <GrabIcon className="w-4 h-4" />
            Grab
          </a>
          <a
            href="https://gofood.link/a/NNXGtg7"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2 px-4 py-2 rounded-full
              glass-warm shadow-neumorphic-sm
              text-sm font-semibold text-espresso
              hover:shadow-[0_0_14px_rgba(238,39,55,0.3)] hover:-translate-y-0.5
              transition-all duration-250 cursor-pointer
            "
            aria-label="Pesan di GoFood"
          >
            <GoFoodIcon className="w-4 h-4" />
            GoFood
          </a>
        </motion.div>

        {/* Hero image strip */}
        <motion.div
          variants={fadeIn}
          className="mt-16 w-full max-w-4xl"
        >
          <div
            className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(74,55,40,0.25)] aspect-[16/7] cursor-zoom-in"
            onClick={() => open(heroImages, 0)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-section.webp"
              alt="Specialty coffee being carefully prepared at Bru Lab"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              loading="eager"
            />
            {/* Warm overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D]/40 via-transparent to-transparent" />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className="text-[10px] font-medium tracking-widest uppercase text-[#4A3728]/50">
          Scroll
        </span>
        <motion.div
          className="w-0.5 h-8 bg-gradient-to-b from-[#D97706] to-transparent rounded-full"
          animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
