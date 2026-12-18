import React from 'react'
import { motion } from 'framer-motion';
import { ArrowRight,Hotel,Plane } from 'lucide-react';
import {
  heading,
  body,
  stagger,
  fadeUp,
  sectionReveal,
  img,
  TRIP_CTA_CARDS,
} from "../../constants/busConstants";
import { Link } from 'react-router-dom';



const ICONS = { hotels: Hotel, flights: Plane };
const TripPlannerCTA = () => {
  return (
    <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-6 py-14 lg:px-12" style={body}>
      <div className="relative isolate overflow-hidden rounded-[2.5rem] shadow-2xl shadow-slate-900/20">
        <img src={img("photo-1436491865332-7a61a109cc05", 1800)} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0F172A]/90 via-[#0F172A]/70 to-[#0F172A]/50" />

        <div className="p-8 sm:p-14">
          <div className="max-w-2xl">
            <h2 style={heading} className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">Ready to plan your next adventure?</h2>
            <p className="mt-4 text-lg text-white/80">Your bus is sorted. Now find the perfect place to stay and the best flights to get you there.</p>
          </div>

          <motion.div variants={stagger} className="mt-10 grid gap-6 md:grid-cols-2">
            {TRIP_CTA_CARDS.map(({ key, title, text, button,path }) => {
              const Icon = ICONS[key];
              return (
                <motion.article
                  key={key}
                  variants={fadeUp}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group flex items-center gap-6 rounded-3xl border border-white/25 bg-white/10 p-7 backdrop-blur-xl transition-colors duration-300 hover:bg-white/15"
                >
                  <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-[#FF6B35] text-white shadow-xl shadow-orange-500/40 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon className="h-9 w-9" />
                  </span>
                  <div className="min-w-0">
                    <h3
                      style={heading}
                      className="text-2xl font-extrabold text-white"
                    >
                      {title}
                    </h3>
                    <p className="mt-1 text-sm text-white/75">{text}</p>
                    <Link to={path}>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] shadow-lg transition-colors duration-300 hover:bg-[#FF6B35] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
                      >
                        {button}
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default TripPlannerCTA
