"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { InstagramIcon, TikTokIcon } from "./BrandIcons";
import { useLightbox } from "./Lightbox";

/* ─── Review data ─── */
const reviews = [
  {
    id: 1,
    text: "Suasana ternyaman untuk WFC!",
    author: "Andini R.",
    stars: 5,
  },
  {
    id: 2,
    text: "Rasa kopinya bener-bener complex dan presisi.",
    author: "Rizky M.",
    stars: 5,
  },
  {
    id: 3,
    text: "Madeleine-nya juara.",
    author: "Sinta P.",
    stars: 5,
  },
  {
    id: 4,
    text: "Magic Coffee jadi ritual pagi saya.",
    author: "Fahmi L.",
    stars: 5,
  },
  {
    id: 5,
    text: "Single origin-nya bikin saya jatuh cinta sama kopi lagi.",
    author: "Dewi K.",
    stars: 5,
  },
  {
    id: 6,
    text: "Ambiance-nya cozy banget, gak mau pulang.",
    author: "Hendra S.",
    stars: 5,
  },
];

/* Duplicate for seamless infinite scroll */
const doubledReviews = [...reviews, ...reviews];

/* ─── Gallery images ─── */
const galleryImages = [
  {
    src: "/menu-4.png",
    alt: "Bru Lab café interior — warm and cozy",
  },
  {
    src: "/menu-5.png",
    alt: "Premium coffee beans",
  },
  {
    src: "/menu-6.png",
    alt: "Artisan pour-over coffee",
  },
  {
    src: "/menu-7.png",
    alt: "Latte art by Bru Lab barista",
  },
  {
    src: "/menu-8.png",
    alt: "Specialty coffee served at Bru Lab",
  },
  {
    src: "/menu-9.png",
    alt: "Artisanal madeleine pastry",
  },
  {
    src: "/menu-10.png",
    alt: "Bru Lab coffee and pastry",
  },
  {
    src: "/menu-11.png",
    alt: "Bru Lab coffee experience",
  },
  {
    src: "/menu-12.png",
    alt: "Bru Lab specialty drink",
  },
  {
    src: "/menu-13.png",
    alt: "Bru Lab cozy atmosphere",
  },
];

/* ─── Review card component ─── */
function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <div className="flex-shrink-0 w-56 sm:w-72 glass-warm shadow-neumorphic-sm rounded-2xl sm:rounded-3xl p-4 sm:p-6 mx-2 sm:mx-3 flex flex-col gap-2 sm:gap-3">
      {/* Quote icon */}
      <Quote size={18} className="text-[#D97706] opacity-70" />

      {/* Stars */}
      <div className="flex gap-0.5" aria-label={`${review.stars} stars`}>
        {Array.from({ length: review.stars }).map((_, i) => (
          <Star
            key={i}
            size={12}
            className="fill-[#F59E0B] text-[#F59E0B]"
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Text */}
      <p
        className="text-[#1A110D] font-medium leading-snug"
        style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem" }}
      >
        &ldquo;{review.text}&rdquo;
      </p>

      {/* Author */}
      <p className="text-xs text-[#4A3728]/60 font-medium mt-auto">
        — {review.author}
      </p>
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

      {/* ── Marquee — Row 1 (left) ── */}
      <div className="relative mb-4 overflow-hidden">
        {/* Edge fades */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#E6D5C3] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#E6D5C3] to-transparent" />

        <div className="flex animate-marquee py-2">
          {doubledReviews.map((review, i) => (
            <ReviewCard key={`a-${review.id}-${i}`} review={review} />
          ))}
        </div>
      </div>

      {/* ── Marquee — Row 2 (right) ── */}
      <div className="relative mb-16 overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#E6D5C3] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#E6D5C3] to-transparent" />

        <div className="flex animate-marquee-reverse py-2">
          {[...doubledReviews].reverse().map((review, i) => (
            <ReviewCard key={`b-${review.id}-${i}`} review={review} />
          ))}
        </div>
      </div>

      {/* ── Photo strip marquee ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mb-16"
      >
        {/* Row 1 — scroll left */}
        <div className="relative overflow-hidden mb-3">
          <div className="flex animate-marquee gap-3 py-1">
            {[...galleryImages, ...galleryImages].map((img, i) => (
              <div
                key={`g1-${i}`}
                onClick={() => open(galleryImages, i % galleryImages.length)}
                className="flex-shrink-0 w-40 h-40 sm:w-52 sm:h-52 relative overflow-hidden rounded-2xl shadow-neumorphic-sm group cursor-zoom-in"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-[#E6D5C3] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-[#E6D5C3] to-transparent" />
        </div>

        {/* Row 2 — scroll right */}
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee-reverse gap-3 py-1">
            {[...galleryImages, ...galleryImages].reverse().map((img, i) => (
              <div
                key={`g2-${i}`}
                onClick={() => open(galleryImages, (galleryImages.length * 2 - 1 - i) % galleryImages.length)}
                className="flex-shrink-0 w-40 h-40 sm:w-52 sm:h-52 relative overflow-hidden rounded-2xl shadow-neumorphic-sm group cursor-zoom-in"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-[#E6D5C3] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-[#E6D5C3] to-transparent" />
        </div>
      </motion.div>

      {/* ── Follow Us CTA ── */}
      <div className="px-5 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <p
            className="text-base text-mocha/70 italic"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Ikuti perjalanan rasa kami —
          </p>
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/brulab.co?igsh=MXN2d2g0ZjU5dGF0MA=="
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2 px-5 py-2.5 rounded-full
                glass-warm shadow-neumorphic-sm
                text-sm font-semibold text-mocha
                hover:text-[#E1306C] hover:-translate-y-0.5
                hover:shadow-[0_0_16px_rgba(225,48,108,0.25)]
                transition-all duration-250 cursor-pointer
              "
              aria-label="Follow Instagram @brulab.co"
            >
              <InstagramIcon className="w-4 h-4" />
              @brulab.co
            </a>
            <a
              href="https://www.tiktok.com/@brulab.co?_t=ZS-8uAh9Wlupx2&_r=1"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2 px-5 py-2.5 rounded-full
                glass-warm shadow-neumorphic-sm
                text-sm font-semibold text-mocha
                hover:text-[#010101] hover:-translate-y-0.5
                hover:shadow-[0_0_16px_rgba(1,1,1,0.15)]
                transition-all duration-250 cursor-pointer
              "
              aria-label="Follow TikTok @brulab.co"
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
