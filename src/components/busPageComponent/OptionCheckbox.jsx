import React from 'react'
import { AnimatePresence,motion } from 'framer-motion';
import { heading } from '../../constants/busConstants';
import { Check } from 'lucide-react';

const OptionCheckbox = ({ id, checked, onChange, icon: Icon, title, text }) => {
  return (
    <label htmlFor={id} className={`group relative flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-all duration-300 focus-within:ring-4 focus-within:ring-orange-100 ${checked ? "border-[#FF6B35] bg-[#FFF4EC]" : "border-[#E5E7EB] bg-white/70 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"}`}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="sr-only" />
      <span aria-hidden="true" className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 transition-all duration-300 ${checked ? "border-[#FF6B35] bg-[#FF6B35] shadow-md shadow-orange-500/30" : "border-slate-300 bg-white group-hover:border-[#FF6B35]"}`}>
        <AnimatePresence>
          {checked && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 500, damping: 25 }}>
              <Check className="h-4 w-4 text-white" strokeWidth={3.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="min-w-0 flex-1">
        <span style={heading} className="flex items-center gap-2 text-[15px] font-bold text-[#0F172A]"><Icon className="h-4 w-4 text-[#FF6B35]" />{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-[#64748B]">{text}</span>
      </span>
    </label>
  );
}

export default OptionCheckbox
