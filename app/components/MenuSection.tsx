"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useInView,
} from "framer-motion";
import { useLightbox } from "./Lightbox";

/* ─── Menu data ─── */
const menuItems = [
  {
    id: "signature-iced-black",
    name: "Signature Iced Black",
    description: "Espresso + Filtered Water + Ice",
    notes: "Bold · Refreshing · Clean",
    tag: "Signature",
    image: "/brulab-menu-item.png",
    imageAlt: "Signature Iced Black Coffee",
    size: "large", // spans 2 cols on desktop
    priceTag: "35k",
  },
  {
    id: "iced-white",
    name: "Signature Iced White",
    description: "Perpaduan espresso dan susu segar",
    notes: "Creamy · Balanced",
    tag: "Coffee",
    image: "/menu-1.png",
    imageAlt: "Signature Iced White",
    size: "small",
    priceTag: "35k",
  },
  {
    id: "iced-matcha-latte",
    name: "Iced Matcha Latte",
    description: "Matcha premium yang earthy",
    notes: "Earthy · Sweet",
    tag: "Non-Coffee",
    image: "/menu-3.png",
    imageAlt: "Iced Matcha Latte",
    size: "small",
    priceTag: "38k",
  },
  {
    id: "dirty-matcha",
    name: "Dirty Matcha",
    description: "Matcha berpadu dengan shot espresso",
    notes: "Complex · Earthy",
    tag: "Signature",
    image: "/menu-4.png",
    imageAlt: "Dirty Matcha",
    size: "large",
    priceTag: "35k",
  },
];

/* ─── 3D Tilt + Backlight card ─── */
const allMenuImages = menuItems.map((m) => ({ src: m.image, alt: m.imageAlt }));

function MenuCard({
  item,
  delay,
  inView,
  index,
}: {
  item: (typeof menuItems)[0];
  delay: number;
  inView: boolean;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { open } = useLightbox();

  /* Rotation */
  const rX = useMotionValue(0);
  const rY = useMotionValue(0);
  const springCfg = { stiffness: 140, damping: 28 };
  const rotateX = useSpring(rX, springCfg);
  const rotateY = useSpring(rY, springCfg);

  /* Backlight glow — transform:translate (GPU) not background update (repaint) */
  const glowX = useMotionValue(-999);
  const glowY = useMotionValue(-999);
  const glowXSmooth = useSpring(glowX, { stiffness: 120, damping: 25 });
  const glowYSmooth = useSpring(glowY, { stiffness: 120, damping: 25 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    rX.set(((y - cy) / cy) * -9);
    rY.set(((x - cx) / cx) * 9);
    glowX.set(x);
    glowY.set(y);
  }

  function handleLeave() {
    rX.set(0);
    rY.set(0);
    glowX.set(-999);
    glowY.set(-999);
  }

  const isLarge = item.size === "large";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay }}
      onClick={() => open(allMenuImages, index)}
      className={`
        relative overflow-hidden rounded-3xl cursor-zoom-in group
        shadow-neumorphic
        ${isLarge ? "col-span-2 aspect-[16/7] md:aspect-[16/10]" : "aspect-square md:aspect-[4/5]"}
      `}
    >
      {/* Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt={item.imageAlt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D]/75 via-[#1A110D]/20 to-transparent" />

      {/* Cursor backlight glow — fixed-size blob moved with transform (GPU) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          x: glowXSmooth,
          y: glowYSmooth,
          background:
            "radial-gradient(closest-side, rgba(217,119,6,0.28), transparent)",
          willChange: "transform",
        }}
      />

      {/* Content overlay */}
      <div
        className="absolute inset-0 p-3 md:p-5 flex flex-col justify-between"
        style={{ transform: "translateZ(20px)" }}
      >
        {/* Tag badge */}
        <div className="flex justify-between items-start">
          <span className="inline-flex items-center px-2 py-0.5 md:px-3 md:py-1 rounded-full glass-warm text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-[#D97706]">
            {item.tag}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-[#D97706] text-white text-[9px] md:text-xs font-bold shadow-sm">
            {item.priceTag}
          </span>
        </div>

        {/* Bottom info */}
        <div>
          <p className="text-[8px] md:text-[10px] font-semibold tracking-[0.15em] uppercase text-[#F59E0B] mb-0.5 md:mb-1">
            {item.notes}
          </p>
          <h3
            className="text-sm md:text-xl leading-tight text-white font-medium mb-0.5 md:mb-1"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {item.name}
          </h3>
          <p className="text-[10px] md:text-sm text-white/70 hidden sm:block">{item.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Section ─── */
export default function MenuSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="menu" className="py-24 px-5 overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="max-w-5xl mx-auto mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#D97706] mb-3">
            Pilihan Kami
          </span>
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] leading-tight text-[#1A110D]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Menu Favorit
          </h2>
        </div>
        <p className="text-sm text-[#4A3728]/70 max-w-xs leading-relaxed">
          Setiap menu dirancang untuk memberikan pengalaman rasa yang presisi dan
          tak terlupakan.
        </p>
      </motion.div>

      {/* Bento grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {/* Row 1: large (2) + small (1) */}
        <MenuCard item={menuItems[0]} delay={0}    inView={inView} index={0} />
        <MenuCard item={menuItems[1]} delay={0.1}  inView={inView} index={1} />

        {/* Row 2: small (1) + large (2) */}
        <MenuCard item={menuItems[2]} delay={0.15} inView={inView} index={2} />
        <MenuCard item={menuItems[3]} delay={0.2}  inView={inView} index={3} />
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
        className="text-center mt-10"
      >
        <a
          href="#full-menu"
          className="
            inline-flex items-center gap-2
            px-7 py-3.5 rounded-full
            glass-warm shadow-neumorphic
            text-[#4A3728] font-semibold text-sm
            hover:bg-[#D97706]/10 hover:text-[#D97706]
            transition-all duration-300 cursor-pointer
          "
        >
          Lihat Menu Lengkap
        </a>
      </motion.div>
    </section>
  );
}
