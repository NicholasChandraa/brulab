"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const faqs = [
  {
    q: "Wi-Fi-nya kencang? Colokan listriknya banyak?",
    a: "Ya! Bru Lab dilengkapi Free Wi-Fi berkecepatan tinggi yang cukup untuk video call dan upload. Stopkontak tersebar di banyak titik — kamu bisa duduk di mana pun tanpa khawatir kehabisan baterai.",
  },
  {
    q: "Apakah ada area Indoor (AC) dan Outdoor/Smoking Area?",
    a: "Ada keduanya. Area Indoor ber-AC dan bebas rokok — cocok untuk fokus kerja atau meeting. Area Semi-Outdoor tersedia untuk yang mau merokok, dengan suasana yang tetap nyaman.",
  },
  {
    q: "Bagaimana dengan parkir? Muat untuk mobil dan motor?",
    a: "Parkir di Bru Lab cukup luas, tersedia untuk mobil maupun motor. Lokasi di BSD memastikan akses yang mudah tanpa pusing cari tempat parkir.",
  },
  {
    q: "Apakah bisa reservasi meja untuk meeting atau gathering kecil?",
    a: "Untuk saat ini Bru Lab belum membuka sistem reservasi online. Kamu bisa langsung datang — kapasitas tempat duduknya cukup besar, dan kami buka dari jam 06.00 sampai 02.00 WIB setiap harinya.",
  },
  {
    q: "Apakah ada minimum order atau batas waktu duduk?",
    a: "Tidak ada minimum order wajib maupun time limit. Selama kamu nyaman dan tempatnya tidak penuh, stay sepuasnya! Kami percaya kenyamanan pelanggan adalah yang utama.",
  },
  {
    q: "Jam berapa Bru Lab buka dan tutup?",
    a: "Bru Lab buka setiap hari mulai pukul 06.00 hingga 02.00 WIB. Dari morning coffee sampai late-night session — kami selalu ada.",
  },
];

function FAQItem({ faq, index, inView }: { faq: typeof faqs[0]; index: number; inView: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.1 + index * 0.07 }}
      className="border-b border-[#4A3728]/10 last:border-0"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group cursor-pointer"
        aria-expanded={open}
      >
        <span
          className="text-base font-medium text-[#1A110D] group-hover:text-[#D97706] transition-colors duration-200 leading-snug"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {faq.q}
        </span>
        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#D97706]/10 flex items-center justify-center text-[#D97706] group-hover:bg-[#D97706]/20 transition-colors duration-200">
          {open ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <p className="text-sm text-[#4A3728]/70 leading-relaxed pb-5 pr-4 sm:pr-10">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} id="faq" className="py-24 px-5">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#D97706] mb-3">
            Tanya Jawab
          </span>
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] leading-tight text-[#1A110D]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Pertanyaan yang Sering Ditanya
          </h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass-warm shadow-neumorphic rounded-3xl px-6 sm:px-8"
        >
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} inView={inView} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
