"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useAnimationFrame } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { InstagramIcon, TikTokIcon } from "./BrandIcons";
import { useLightbox } from "./Lightbox";

/* ─── Data ─── */
const reviews = [
  { id: 1, text: "Suasana ternyaman untuk WFC!", author: "Andini R.", stars: 5 },
  { id: 2, text: "Rasa kopinya bener-bener complex dan presisi.", author: "Rizky M.", stars: 5 },
  { id: 3, text: "Madeleine-nya juara.", author: "Sinta P.", stars: 5 },
  { id: 4, text: "Magic Coffee jadi ritual pagi saya.", author: "Fahmi L.", stars: 5 },
  { id: 5, text: "Single origin-nya bikin saya jatuh cinta sama kopi lagi.", author: "Dewi K.", stars: 5 },
  { id: 6, text: "Ambiance-nya cozy banget, gak mau pulang.", author: "Hendra S.", stars: 5 },
];

const galleryImages = [
  { src: "/menu-4.png",  alt: "Bru Lab café interior" },
  { src: "/menu-5.png",  alt: "Premium coffee beans" },
  { src: "/menu-6.png",  alt: "Artisan pour-over coffee" },
  { src: "/menu-7.png",  alt: "Latte art by Bru Lab barista" },
  { src: "/menu-8.png",  alt: "Specialty coffee served at Bru Lab" },
  { src: "/menu-9.png",  alt: "Artisanal madeleine pastry" },
  { src: "/menu-10.png", alt: "Bru Lab coffee and pastry" },
  { src: "/menu-11.png", alt: "Bru Lab coffee experience" },
  { src: "/menu-12.png", alt: "Bru Lab specialty drink" },
  { src: "/menu-13.png", alt: "Bru Lab cozy atmosphere" },
];

/* ─── Infinite strip: transform-based, touch-draggable ─── */
function InfiniteStrip<T>({
  items,
  renderItem,
  speed = 0.5,
  direction = "left",
  className = "",
}: {
  items: T[];
  renderItem: (item: T, index: number, set: number) => React.ReactNode;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}) {
  const innerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const paused = useRef(false);
  const touchStartX = useRef(0);
  const touchStartMotionX = useRef(0);

  // Init "right" direction: start at -halfWidth
  useEffect(() => {
    if (direction === "right" && innerRef.current) {
      x.set(-(innerRef.current.scrollWidth / 2));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [direction]);

  useAnimationFrame((_, delta) => {
    if (paused.current || !innerRef.current) return;
    const halfWidth = innerRef.current.scrollWidth / 2;
    if (!halfWidth) return;

    const step = speed * (delta / 16);
    let next = x.get() + (direction === "left" ? -step : step);

    // Seamless loop
    if (direction === "left" && next <= -halfWidth) next += halfWidth;
    if (direction === "right" && next >= 0) next -= halfWidth;

    x.set(next);
  });

  const onTouchStart = (e: React.TouchEvent) => {
    paused.current = true;
    touchStartX.current = e.touches[0].clientX;
    touchStartMotionX.current = x.get();
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const diff = e.touches[0].clientX - touchStartX.current;
    x.set(touchStartMotionX.current + diff);
  };

  const onTouchEnd = () => {
    // Normalize so loop stays intact after drag
    if (innerRef.current) {
      const halfWidth = innerRef.current.scrollWidth / 2;
      let cur = x.get();
      while (cur <= -halfWidth) cur += halfWidth;
      while (cur > 0) cur -= halfWidth;
      x.set(cur);
    }
    paused.current = false;
  };

  return (
    <div
      className={`overflow-hidden cursor-grab active:cursor-grabbing ${className}`}
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <motion.div
        ref={innerRef}
        style={{ x }}
        className="flex will-change-transform"
      >
        {items.map((item, i) => renderItem(item, i, 0))}
        {items.map((item, i) => renderItem(item, i, 1))}
      </motion.div>
    </div>
  );
}

/* ─── Section ─── */
export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { open } = useLightbox();

  return (
    <section ref={ref} id="reviews" className="py-24 overflow-hidden">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="px-5 text-center mb-14"
      >
        <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#D97706] mb-4">
          Kata Mereka
        </span>
        <h2
          className="text-[clamp(2rem,5vw,3.5rem)] leading-tight text-[#1A110D]"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Bru Lab dalam Hati Mereka
        </h2>
      </motion.div>

      {/* Reviews — 1 baris */}
      <div className="relative mb-12">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#E6D5C3] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#E6D5C3] to-transparent" />
        <InfiniteStrip
          items={reviews}
          direction="left"
          speed={0.5}
          className="py-2"
          renderItem={(review, _, set) => (
            <div
              key={`r-${set}-${review.id}`}
              className="flex-shrink-0 w-[72vw] max-w-[260px] sm:w-64 glass-warm shadow-neumorphic-sm rounded-2xl p-4 mx-2 flex flex-col gap-2"
            >
              <Quote size={14} className="text-[#D97706] opacity-70" />
              <div className="flex gap-0.5">
                {Array.from({ length: review.stars }).map((_, k) => (
                  <Star key={k} size={10} className="fill-[#F59E0B] text-[#F59E0B]" aria-hidden />
                ))}
              </div>
              <p className="text-sm text-[#1A110D] font-medium leading-snug" style={{ fontFamily: "var(--font-serif)" }}>
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="text-xs text-[#4A3728]/60 font-medium mt-auto">— {review.author}</p>
            </div>
          )}
        />
      </div>

      {/* Gallery — 2 baris */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mb-16 flex flex-col gap-3"
      >
        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#E6D5C3] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#E6D5C3] to-transparent" />
          <InfiniteStrip
            items={galleryImages}
            direction="left"
            speed={0.45}
            className="py-1"
            renderItem={(img, i, set) => (
              <div
                key={`g1-${set}-${i}`}
                onClick={() => open(galleryImages, i)}
                className="flex-shrink-0 w-36 h-36 sm:w-44 sm:h-44 relative overflow-hidden rounded-2xl shadow-neumorphic-sm mx-1.5 cursor-zoom-in group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            )}
          />
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#E6D5C3] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#E6D5C3] to-transparent" />
          <InfiniteStrip
            items={[...galleryImages].reverse()}
            direction="right"
            speed={0.45}
            className="py-1"
            renderItem={(img, i, set) => (
              <div
                key={`g2-${set}-${i}`}
                onClick={() => open(galleryImages, galleryImages.length - 1 - i)}
                className="flex-shrink-0 w-36 h-36 sm:w-44 sm:h-44 relative overflow-hidden rounded-2xl shadow-neumorphic-sm mx-1.5 cursor-zoom-in group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            )}
          />
        </div>
      </motion.div>

      {/* Follow Us CTA */}
      <div className="px-5 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <p className="text-base text-mocha/70 italic" style={{ fontFamily: "var(--font-serif)" }}>
            Ikuti perjalanan rasa kami —
          </p>
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/brulab.co?igsh=MXN2d2g0ZjU5dGF0MA=="
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-warm shadow-neumorphic-sm text-sm font-semibold text-mocha hover:text-[#E1306C] hover:-translate-y-0.5 transition-all duration-250 cursor-pointer"
            >
              <InstagramIcon className="w-4 h-4" />
              @brulab.co
            </a>
            <a
              href="https://www.tiktok.com/@brulab.co?_t=ZS-8uAh9Wlupx2&_r=1"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-warm shadow-neumorphic-sm text-sm font-semibold text-mocha hover:text-[#010101] hover:-translate-y-0.5 transition-all duration-250 cursor-pointer"
            >
              <TikTokIcon className="w-4 h-4" />
              TikTok
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
