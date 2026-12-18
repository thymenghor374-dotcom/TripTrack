import React from 'react'
import { motion } from "framer-motion";
import { Bus, MapPin, ArrowRight } from "lucide-react";
import {
  BUS_DESTINATIONS,
  body,
  heading,
  stagger,
  sectionReveal,
  fadeUp,
} from "../../constants/busConstants";

const PopularBusDestinations = () => {
  return (
    <motion.section id="destinations" {...sectionReveal} className="mx-auto max-w-7xl scroll-mt-28 px-6 py-14 lg:px-12" style={body}>
      <div className="mb-10 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">Popular destinations</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">Popular bus rental destinations</h2>
        <p className="mt-3 text-[#64748B]">Explore the cities travellers are hiring buses for right now.</p>
      </div>
      <motion.div variants={stagger} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {BUS_DESTINATIONS.map((d) => (
          <motion.article
            key={d.name}
            variants={fadeUp}
            whileHover={{ y: -8 }}
            className="group relative h-[380px] overflow-hidden rounded-3xl bg-slate-200 shadow-lg transition-shadow duration-500 hover:shadow-2xl hover:shadow-slate-900/20"
          >
            <img src={d.src} alt={`${d.name} bus rental`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/25 to-transparent" />
            <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Bus className="h-3.5 w-3.5" /> {d.buses} buses available
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 style={heading} className="flex items-center gap-2 text-2xl font-extrabold text-white"><MapPin className="h-5 w-5 text-[#FF6B35]" />{d.name}</h3>
              <p className="mt-1 text-sm text-white/80">From <span className="font-bold text-white">${d.from}</span> / day</p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors duration-300 hover:bg-[#FF6B35] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
              >
                Explore <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </motion.section>
  );
}

export default PopularBusDestinations
