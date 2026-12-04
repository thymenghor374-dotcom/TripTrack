import React,{useState} from 'react'
import { ChevronDown } from 'lucide-react';
import { motion,AnimatePresence } from 'framer-motion';
import { body,heading } from '../../constants/filterComponent';

const Accordion = ({ items }) => {
  const [open, setOpen] = useState(0);
  return (
    <div className="rounded-3xl border border-[#E5E7EB] bg-white px-6 shadow-xl shadow-slate-900/5 sm:px-8" style={body}>
      {items.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className="border-b border-[#EEF0F3] last:border-b-0">
            <h3>
              <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)} className="group flex w-full items-center justify-between gap-4 py-5 text-left">
                <span style={heading} className="text-lg font-bold text-[#0F172A] transition-colors duration-300 group-hover:text-[#FF6B35]">{q}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-300 ${on ? "rotate-180 text-[#FF6B35]" : ""}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                  <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[#64748B]">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion
