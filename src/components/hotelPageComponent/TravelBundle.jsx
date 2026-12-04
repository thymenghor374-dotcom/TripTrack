import React from 'react'
import { motion } from 'framer-motion';
import ReserveButton from './ReserveButton';
import { BUNDLE,fadeUp } from '../../constants/hotelComponent ';
import { body,heading } from '../../constants/filterComponent';
import { BadgePercent,ArrowRight } from 'lucide-react';

const TravelBundle = () => {
  return (
    <section className="px-6 pb-20 pt-6 lg:px-12" style={body}>
      <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#0F172A] p-8 shadow-2xl shadow-slate-900/25 sm:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#FF6B35]/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-xl"><BadgePercent className="h-4 w-4 text-[#FF6B35]" /> Travel Bundle</p>
            <h2 style={heading} className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">Save More</h2>
            <p className="mt-4 max-w-md text-lg text-white/75">Combine your flight, hotel, airport transfer and activities and <strong className="text-[#FF6B35]">save 20%</strong> on your whole trip.</p>
            <ReserveButton className="mt-8 w-full sm:w-auto sm:px-9 sm:py-4 sm:text-lg">Build Your Package <ArrowRight className="h-5 w-5" /></ReserveButton>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {BUNDLE.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-4 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/15">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30"><Icon className="h-6 w-6" /></span>
                <div><p style={heading} className="font-bold text-white">{title}</p><p className="text-sm text-white/65">{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

export default TravelBundle
