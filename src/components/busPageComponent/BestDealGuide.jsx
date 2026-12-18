import React from 'react'
import { motion } from 'framer-motion';
import {
  DEAL_STEPS,
  fadeUp,
  heading,
  stagger,
  sectionReveal,
  body
} from "../../constants/busConstants";

const BestDealGuide = () => {
  return (
    <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-6 py-14 lg:px-12" style={body}>
      <div className="mb-12 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">Step by step</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">How to find the best bus hire deal</h2>
        <p className="mt-3 text-[#64748B]">Six simple steps from searching to riding.</p>
      </div>

      <motion.ol variants={stagger} className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* connecting line on desktop */}
        <span aria-hidden="true" className="pointer-events-none absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-[#FF6B35]/30 lg:block" />
        {DEAL_STEPS.map(({ icon: Icon, title, text }, i) => (
          <motion.li
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl border border-[#E5E7EB] bg-white p-8 pt-12 shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/10"
          >
            <span className="absolute -top-8 left-8 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF8F5C] text-white shadow-xl shadow-orange-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              <Icon className="h-7 w-7" />
            </span>
            <span style={heading} className="absolute right-6 top-4 text-6xl font-extrabold text-[#F1F5F9] transition-colors duration-300 group-hover:text-[#FFE6D9]">0{i + 1}</span>
            <h3 style={heading} className="relative mt-2 text-xl font-bold text-[#0F172A]">{title}</h3>
            <p className="relative mt-2 leading-relaxed text-[#64748B]">{text}</p>
          </motion.li>
        ))}
      </motion.ol>
    </motion.section>
  );
}

export default BestDealGuide
