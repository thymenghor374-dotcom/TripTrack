import React,{useState} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import { ROAD_TRIP_TABS,body,heading,sectionReveal,ROAD_TRIP_LINKS } from '../../constants/busConstants';
import { ArrowUpRight } from 'lucide-react';

const RoadTripPlanning = () => {
  const [tab, setTab] = useState(ROAD_TRIP_TABS[0]);

  return (
    <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-6 py-14 pb-20 lg:px-12" style={body}>
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">Keep exploring</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">Planning your road trip</h2>
      </div>

      <div role="tablist" aria-label="Road trip topics" className="-mx-6 mb-8 flex gap-2.5 overflow-x-auto px-6 py-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {ROAD_TRIP_TABS.map((t) => {
          const on = tab === t;
          return (
            <motion.button
              key={t}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setTab(t)}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className={`relative shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-[color,border-color,box-shadow,background-color] duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
                on ? "border-transparent text-white" : "border-[#E5E7EB] bg-white/80 text-[#64748B] backdrop-blur-md hover:border-[#FF6B35] hover:bg-white hover:text-[#0F172A]"
              }`}
            >
              {on && <motion.span layoutId="road-trip-pill" aria-hidden="true" transition={{ type: "spring", stiffness: 420, damping: 32 }} className="absolute inset-0 rounded-full bg-[#0F172A] shadow-lg shadow-slate-900/25" />}
              <span className="relative z-10">{t}</span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={tab}
          role="tabpanel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ROAD_TRIP_LINKS[tab].map((label) => (
            <li key={label}>
              <motion.a
                href="#top"
                whileHover={{ x: 6 }}
                className="group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[15px] font-medium text-[#0F172A] transition-colors duration-300 hover:bg-white hover:text-[#FF6B35] hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100"
              >
                <span className="truncate">{label}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF6B35]" />
              </motion.a>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </motion.section>
  );
}

export default RoadTripPlanning
