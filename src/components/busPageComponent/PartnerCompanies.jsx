import React from 'react'
import { motion } from 'framer-motion';
import {
  BUS_COMPANIES,
  APP_FEATURES,
  sectionReveal,
  body,
  heading,
  stagger,
  fadeUp,
} from "../../constants/busConstants";
import PhoneMock from "./PhoneMock";
import StoreBadge from "./StoreBadge";
import { Star,Check,Play,Apple } from 'lucide-react';

const PartnerCompanies = () => {
  return (
    <motion.section id="partners" {...sectionReveal} className="mx-auto max-w-7xl scroll-mt-28 px-6 py-14 lg:px-12" style={body}>
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0F172A] p-8 shadow-2xl shadow-slate-900/25 sm:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#FF6B35]/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">Partner bus companies</p>
            <h2 style={heading} className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">Trusted by leading bus operators</h2>
            <motion.ul variants={stagger} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BUS_COMPANIES.map((c) => (
                <motion.li key={c.id} variants={fadeUp} whileHover={{ y: -4, scale: 1.03 }} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xl transition-colors duration-300 hover:bg-white/15">
                  <span style={heading} className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-sm font-extrabold text-white shadow-lg ${c.tone}`}>{c.initials}</span>
                  <span className="text-sm font-semibold text-white">{c.name}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex items-center gap-6">
              <PhoneMock />
              <div>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> 4.9 · TripTrack app
                </p>
                <h3 style={heading} className="mt-3 text-2xl font-extrabold text-white">Take TripTrack with you</h3>
                <ul className="mt-3 space-y-2">
                  {APP_FEATURES.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-white/80"><Check className="h-4 w-4 text-[#FF6B35]" strokeWidth={3} />{f}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <StoreBadge icon={Play} small="Get it on" big="Google Play" />
              <StoreBadge icon={Apple} small="Download on the" big="App Store" />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export default PartnerCompanies
