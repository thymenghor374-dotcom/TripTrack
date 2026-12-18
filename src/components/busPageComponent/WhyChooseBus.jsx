import React from 'react'
import { motion } from 'framer-motion';
import {
  WHY_FEATURES,
  body,
  heading,
  fadeUp,
  stagger,
  sectionReveal,
} from "../../constants/busConstants";

const WhyChooseBus = () => {
  return (
    <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-6 py-14 lg:px-12" style={body}>
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">Why TripTrack</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">Why choose TripTrack for bus hire</h2>
        <p className="mt-3 text-[#64748B]">Everything you need to book the right bus, at the right price, with total peace of mind.</p>
      </div>
      <motion.ul variants={stagger} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_FEATURES.map(({ icon: Icon, title, text, tone }) => (
          <motion.li
            key={title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/10"
          >
            <span className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${tone}`}><Icon className="h-6 w-6" /></span>
            <h3 style={heading} className="mt-6 text-xl font-bold text-[#0F172A]">{title}</h3>
            <p className="mt-3 leading-relaxed text-[#64748B]">{text}</p>
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}

export default WhyChooseBus
