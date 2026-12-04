import React,{useState} from 'react'
import { motion,AnimatePresence } from 'framer-motion';

const PropertyChip = ({ chip, selected, onClick }) => {
  const info = chip.kind === "info";
  const [tip, setTip] = useState(false);
  return (
    <div className="relative shrink-0" onMouseEnter={() => info && setTip(true)} onMouseLeave={() => setTip(false)}>
      <motion.button
        type="button"
        aria-pressed={info ? undefined : selected}
        aria-describedby={info ? `tip-${chip.id}` : undefined}
        onClick={info ? undefined : onClick}
        onFocus={() => info && setTip(true)}
        onBlur={() => setTip(false)}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        className={`group flex items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
          selected
            ? "border-[#FF6B35] bg-[#FF6B35] text-white shadow-[0_8px_24px_-6px_rgba(255,107,53,0.6)]"
            : "border-[#E5E7EB] bg-white text-[#0F172A] shadow-sm hover:border-[#FF6B35] hover:bg-[#FFF4EC]"
        } ${info ? "cursor-help" : "cursor-pointer"}`}
      >
        <span className="inline-block transition-transform duration-300 group-hover:scale-125">
          <motion.span key={selected ? "on" : "off"} animate={selected ? { y: [0, -7, 0], scale: [1, 1.3, 1] } : undefined} transition={{ duration: 0.5 }} className="inline-block" aria-hidden="true">
            {chip.emoji}
          </motion.span>
        </span>
        {chip.label}
      </motion.button>
      <AnimatePresence>
        {info && tip && (
          <motion.span
            id={`tip-${chip.id}`}
            role="tooltip"
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 hidden w-56 -translate-x-1/2 rounded-2xl bg-[#0F172A] px-4 py-3 text-xs font-medium leading-relaxed text-white shadow-xl sm:block"
          >
            {chip.tip}
            <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#0F172A]" />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PropertyChip
