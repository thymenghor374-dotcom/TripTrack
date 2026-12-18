import React,{useState} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { BUS_FAQS,heading,body,sectionReveal } from '../../constants/busConstants';

const BusFAQs = () => {
  const [open, setOpen] = useState(0);
  return (
    <motion.section id="faqs" {...sectionReveal} className="mx-auto max-w-4xl scroll-mt-28 px-6 py-14 lg:px-12" style={body}>
      <div className="mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">FAQ</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">Frequently asked questions</h2>
      </div>
      <div className="rounded-3xl border border-[#E5E7EB] bg-white px-6 shadow-xl shadow-slate-900/5 sm:px-8">
        {BUS_FAQS.map(([q, a], i) => {
          const on = open === i;
          return (
            <div key={q} className="border-b border-[#EEF0F3] last:border-b-0">
              <h3>
                <button
                  type="button"
                  id={`faq-btn-${i}`}
                  aria-expanded={on}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100"
                >
                  <span style={heading} className="text-lg font-bold text-[#0F172A] transition-colors duration-300 group-hover:text-[#FF6B35]">{q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-[#FF6B35] text-white" : "bg-[#F8FAFC] text-[#64748B] group-hover:bg-[#FFF4EC]"}`}>
                    <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                    <p className="pb-6 pr-12 text-[15px] leading-relaxed text-[#64748B]">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}

export default BusFAQs
