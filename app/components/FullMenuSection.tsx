"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Coffee, Sparkles, Leaf } from "lucide-react";

interface MenuItem {
  name: string;
  price: string;
  description: string;
}

interface MenuCategory {
  id: string;
  num: string;
  icon: React.ElementType;
  label: string;
  items: MenuItem[];
}

const categories: MenuCategory[] = [
  {
    id: "coffee",
    num: "01",
    icon: Coffee,
    label: "Coffee",
    items: [
      { name: "Kopi Brulab 01", price: "22k", description: "Es kopi susu andalan BruLab" },
      { name: "Black", price: "22k", description: "Espresso klasik dengan air" },
      { name: "White — Latte / Magic", price: "26k / 28k", description: "Espresso dan susu creamy" },
      { name: "Espresso Tonic", price: "24k", description: "Espresso segar dengan tonik" },
    ],
  },
  {
    id: "modern",
    num: "02",
    icon: Sparkles,
    label: "Modern Coffee",
    items: [
      { name: "Spanish Latte", price: "28k", description: "Sentuhan manis khas Spanish" },
      { name: "Aren Latte", price: "28k", description: "Kopi susu gula aren pilihan" },
      { name: "Gui Hua Latte", price: "28k", description: "Aroma floral osmanthus" },
      { name: "Manuka Honey Coffee", price: "28k", description: "Dengan madu Manuka asli" },
      { name: "Dirty Matcha", price: "35k", description: "Matcha berpadu espresso" },
    ],
  },
  {
    id: "non-coffee",
    num: "03",
    icon: Leaf,
    label: "Non-Coffee",
    items: [
      { name: "Matcha Latte", price: "30k", description: "Matcha premium earthy" },
      { name: "Signature Chocolate", price: "35k", description: "Cokelat kaya dan creamy" },
      { name: "Golden One", price: "30k", description: "Mocktail segar hangat" },
      { name: "Amber Bloom", price: "30k", description: "Kreasi floral menyegarkan" },
    ],
  },
];

const ALL = "all";
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function CategoryCard({
  cat,
  delay,
  fullWidth = false,
}: {
  cat: MenuCategory;
  delay: number;
  fullWidth?: boolean;
}) {
  const Icon = cat.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
      className="relative glass-warm shadow-neumorphic rounded-3xl overflow-hidden"
    >
      {/* Big decorative number — background */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-4 -right-2 text-[8rem] leading-none font-bold select-none"
        style={{
          fontFamily: "var(--font-serif)",
          color: "rgba(74,55,40,0.055)",
        }}
      >
        {cat.num}
      </span>

      {/* Category label */}
      <div className="relative flex items-center gap-2.5 px-6 pt-6 pb-4">
        <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-[#D97706]/12 flex-shrink-0">
          <Icon size={15} className="text-[#D97706]" strokeWidth={1.8} />
        </span>
        <h3
          className="text-xl text-[#1A110D]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {cat.label}
        </h3>
      </div>

      {/* Divider */}
      <div className="mx-6 border-t border-[#4A3728]/10" />

      {/* Items — 2-col grid when fullWidth */}
      <div
        className={`relative px-6 pb-5 pt-1 ${
          fullWidth ? "grid grid-cols-1 sm:grid-cols-2 gap-x-8" : ""
        }`}
      >
        {cat.items.map((item, i) => (
          <div
            key={item.name}
            className="group flex items-center justify-between gap-3 py-3.5 border-b border-[#4A3728]/8 last:border-0"
          >
            <div className="min-w-0">
              <p
                className="text-[0.92rem] font-medium text-[#1A110D] leading-snug group-hover:text-[#D97706] transition-colors duration-200"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {item.name}
              </p>
              <p className="text-[0.75rem] text-[#4A3728]/60 mt-0.5 leading-snug">
                {item.description}
              </p>
            </div>
            <span className="flex-shrink-0 text-xs font-semibold text-[#4A3728] bg-[#4A3728]/8 px-2.5 py-1 rounded-full tabular-nums">
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function FullMenuSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [filter, setFilter] = useState(ALL);

  const visible =
    filter === ALL ? categories : categories.filter((c) => c.id === filter);

  const topTwo = visible.filter((_, i) =>
    filter === ALL ? i < 2 : true
  );
  const bottom = filter === ALL ? visible.filter((_, i) => i >= 2) : [];

  return (
    <section ref={ref} id="full-menu" className="py-24 px-5">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#D97706] mb-3">
              Semua Menu
            </span>
            <h2
              className="text-[clamp(2rem,5vw,3.2rem)] leading-tight text-[#1A110D]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Daftar Menu Lengkap
            </h2>
          </div>
          <p className="text-sm text-[#4A3728]/65 max-w-xs leading-relaxed sm:text-right">
            Dikalibrasi dengan teliti untuk pengalaman terbaik.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {[
            { id: ALL, label: "Semua", icon: null },
            ...categories.map((c) => ({ id: c.id, label: c.label, icon: c.icon })),
          ].map((tab) => {
            const isActive = filter === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border"
                style={{
                  background: isActive ? "#1A110D" : "transparent",
                  color: isActive ? "#FFF8F0" : "#4A3728",
                  borderColor: isActive ? "#1A110D" : "rgba(74,55,40,0.2)",
                }}
              >
                {Icon && <Icon size={12} strokeWidth={2} />}
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Cards layout */}
        <AnimatePresence mode="wait">
          <motion.div key={filter} className="flex flex-col gap-4">
            {/* Top row — 2 cols on md+ */}
            {topTwo.length > 0 && (
              <div
                className={
                  topTwo.length === 2
                    ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                    : "grid grid-cols-1 gap-4"
                }
              >
                {topTwo.map((cat, i) => (
                  <CategoryCard key={cat.id} cat={cat} delay={i * 0.07} />
                ))}
              </div>
            )}

            {/* Bottom row — full width */}
            {bottom.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                cat={cat}
                delay={0.14 + i * 0.07}
                fullWidth
              />
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
