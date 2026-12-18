import React from 'react'
import { motion } from 'framer-motion';
import {
  CONFIDENCE_ITEMS,
  heading,
  stagger,
  fadeUp,
  sectionReveal,
  body
} from "../../constants/busConstants";

const HireWithConfidence = () => {
  return (
    <motion.section id="confidence" {...sectionReveal} className="mx-auto max-w-7xl scroll-mt-28 px-6 py-14 lg:px-12" style={body}>
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">Safety first</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">Hire a bus with confidence</h2>
        <p className="mt-3 text-[#64748B]">Your safety and comfort come first. Here is how TripTrack keeps every journey reliable.</p>
      </div>
      <motion.ul variants={stagger} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {CONFIDENCE_ITEMS.map(({ icon: Icon, title, text }) => (
          <motion.li
            key={title}
            variants={fadeUp}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/10"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#FFF4EC] transition-transform duration-500 group-hover:scale-[2.2]" />
            <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF8F5C] text-white shadow-lg shadow-orange-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              <Icon className="h-8 w-8" />
            </span>
            <h3 style={heading} className="relative mt-6 text-lg font-bold text-[#0F172A]">{title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-[#64748B]">{text}</p>
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}

export default HireWithConfidence
