// "use client";

// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { MessageCircle } from "lucide-react";
// import { GrabIcon, GoFoodIcon } from "./BrandIcons";

// const EASE = [0.23, 1, 0.32, 1] as const;

// export default function MobileFooter() {
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setVisible(true), 1200);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <AnimatePresence>
//       {visible && (
//         <motion.div
//           key="mobile-cta-bar"
//           initial={{ y: 100, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: 100, opacity: 0 }}
//           transition={{ duration: 0.5, ease: EASE }}
//           className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-4 pb-4 pt-3 glass-warm border-t border-mocha/10 shadow-[0_-4px_20px_rgba(74,55,40,0.15)]"
//           role="complementary"
//           aria-label="Quick order bar"
//         >
//           {/* Row 1 — primary order platforms */}
//           <div className="flex gap-2.5 max-w-sm mx-auto mb-2">
//             <a
//               href="https://r.grab.com/g/6-20250223_183215_6AC4B52D188A43EE8D9283EA5417E5EC_MEXMPS-6-C64YHE4FCX2DTA"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-[#00B14F] text-white text-sm font-bold shadow-[0_4px_14px_rgba(0,177,79,0.4)] hover:bg-[#009940] transition-colors duration-200 cursor-pointer"
//               aria-label="Pesan via Grab"
//             >
//               <GrabIcon className="w-5 h-5" />
//               Grab
//             </a>
//             <a
//               href="https://gofood.link/a/NNXGtg7"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-[#EE2737] text-white text-sm font-bold shadow-[0_4px_14px_rgba(238,39,55,0.4)] hover:bg-[#cc1f2d] transition-colors duration-200 cursor-pointer"
//               aria-label="Pesan via GoFood"
//             >
//               <GoFoodIcon className="w-5 h-5" />
//               GoFood
//             </a>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }
