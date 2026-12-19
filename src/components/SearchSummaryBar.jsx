import React from 'react'
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { monthYear,EASE,body,heading,stripCode } from '../constants/moreDestinationConstant';


const SearchSummaryBar = ({ from, to, date, travellers, cabin, onClick }) => {
  const when = monthYear(date);
  const secondary = [when, travellers, cabin].filter(Boolean);
  const label = `Edit flight search: ${from} to ${to}, ${secondary.join(", ")}`;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-expanded={false}
      whileHover={{ y: -2, boxShadow: "0 18px 40px -12px rgba(15,23,42,0.45)" }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2, ease: EASE }}
      className="flex min-h-[60px] w-full items-center gap-3 rounded-[22px] border border-white/10 bg-[#0F172A] p-2 pr-5 text-left text-white shadow-xl shadow-slate-900/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50 sm:min-h-[64px] sm:gap-4 sm:p-2.5"
      style={body}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30 sm:h-12 sm:w-12">
        <Search className="h-5 w-5" strokeWidth={2.5} />
      </span>

      {/* tablet / desktop: one line */}
      <span className="hidden min-w-0 flex-1 items-center justify-center gap-x-3 text-sm sm:flex sm:flex-wrap sm:text-[15px]">
        <span style={heading} className="font-semibold text-white">{from} → {to}</span>
        {secondary.map((s) => (
          <span key={s} className="flex items-center gap-3 text-white/75">
            <span aria-hidden="true" className="text-white/40">•</span>
            {s}
          </span>
        ))}
      </span>

      {/* mobile: two lines */}
      <span className="min-w-0 flex-1 sm:hidden">
        <span style={heading} className="block truncate text-[15px] font-semibold">{stripCode(from)} → {stripCode(to)}</span>
        <span className="block truncate text-xs text-white/70">{secondary.join(" • ")}</span>
      </span>
    </motion.button>
  );
}

export default SearchSummaryBar
