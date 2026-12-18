import React from 'react'
import { motion } from 'framer-motion';
import { FAST_FACTS,stagger,sectionReveal,heading,body,fadeUp } from '../../constants/busConstants';

const BusFastFacts = () => {
  return (
    <motion.section id="fast-facts" {...sectionReveal} className="mx-auto max-w-7xl scroll-mt-28 px-6 py-14 lg:px-12" style={body}>
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">By the numbers</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">Bus hire fast facts</h2>
        <p className="mt-3 text-[#64748B]">Handy insights from thousands of TripTrack bus bookings.</p>
      </div>
      <motion.ul variants={stagger} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FAST_FACTS.map(({ icon: Icon, label, value, note }) => (
          <motion.li
            key={label}
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.02 }}
            className="flex items-center gap-5 rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/10"
          >
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#FFF4EC] text-[#FF6B35]"><Icon className="h-7 w-7" /></span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#64748B]">{label}</p>
              <p style={heading} className="text-4xl font-extrabold tracking-tight text-[#0F172A]">{value}</p>
              <p className="truncate text-xs text-[#94A3B8]">{note}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}

export default BusFastFacts
