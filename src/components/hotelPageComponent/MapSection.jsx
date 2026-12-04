import React,{useState} from 'react'
import { motion } from 'framer-motion';
import Section from './Section';
import { MAP_PINS,PIN_STYLE } from '../../constants/hotelComponent ';
import { body } from '../../constants/filterComponent';
import {Navigation} from 'lucide-react';

const MapSection = () => {
  const [show, setShow] = useState({ hotel: true, airport: true, attraction: true, restaurant: true });
  const legend = [["airport", "Airport"], ["attraction", "Attractions"], ["restaurant", "Restaurants"]];
  return (
    <Section eyebrow="Location" title="Explore the area">
      <div className="relative h-[460px] overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#EAF2F8] shadow-xl shadow-slate-900/5" style={body}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <rect width="100" height="100" fill="#F1F5F9" />
          <path d="M0 62 C20 52 36 70 54 58 S86 40 100 48 L100 62 C86 54 70 70 54 72 S18 66 0 78 Z" fill="#BFDDF2" />
          <g stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round">
            <path d="M0 30 H100" /><path d="M0 84 H100" /><path d="M24 0 V100" /><path d="M76 0 V100" /><path d="M0 0 L100 100" strokeWidth="1" />
          </g>
          <g fill="#D9E8D2"><rect x="30" y="8" width="14" height="14" rx="3" /><rect x="82" y="68" width="14" height="14" rx="3" /></g>
        </svg>

        {MAP_PINS.map((p) => {
          const S = PIN_STYLE[p.kind];
          const visible = show[p.kind];
          return (
            <motion.div key={p.id} initial={false} animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.6 }} style={{ left: `${p.x}%`, top: `${p.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2" aria-hidden={!visible}>
              <div className="group relative flex flex-col items-center">
                {p.kind === "hotel" && <span className="absolute inset-0 animate-ping rounded-full bg-[#FF6B35]/40" />}
                <span className={`relative grid h-10 w-10 place-items-center rounded-full border-2 border-white shadow-lg transition-transform duration-300 group-hover:scale-125 ${S.tone} ${p.kind === "hotel" ? "h-12 w-12" : ""}`}><S.icon className="h-5 w-5" /></span>
                <span className="mt-1.5 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#0F172A] shadow-md">{p.label}</span>
              </div>
            </motion.div>
          );
        })}

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {legend.map(([k, label]) => (
            <button key={k} type="button" aria-pressed={show[k]} onClick={() => setShow((s) => ({ ...s, [k]: !s[k] }))}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-md backdrop-blur-md transition-all duration-300 ${show[k] ? "border-white/70 bg-white/90 text-[#0F172A]" : "border-white/40 bg-white/50 text-[#94A3B8]"}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${PIN_STYLE[k].tone.split(" ")[0]}`} /> {label}
            </button>
          ))}
        </div>
        <motion.button type="button" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white shadow-xl">
          <Navigation className="h-4 w-4" /> Get Directions
        </motion.button>
      </div>
    </Section>
  );
}

export default MapSection
