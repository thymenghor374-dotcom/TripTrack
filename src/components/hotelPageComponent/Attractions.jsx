import React from 'react'
import { motion } from 'framer-motion';
import Section from './Section';
import { ATTRACTIONS,stagger,fadeUp } from '../../constants/hotelComponent ';
import { body,heading } from '../../constants/filterComponent';
import { MapPin,Footprints,Car } from 'lucide-react';

const Attractions = () => {
  return (
    <Section eyebrow="Around the hotel" title="Nearby attractions">
      <motion.div variants={stagger} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ATTRACTIONS.map((a) => (
          <motion.article key={a.name} variants={fadeUp} className="group overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl" style={body}>
            <div className="relative h-44 overflow-hidden bg-slate-200">
              <img src={a.src} alt={a.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-[#0F172A] backdrop-blur-md"><MapPin className="h-3.5 w-3.5 text-[#FF6B35]" />{a.dist}</span>
            </div>
            <div className="flex items-center justify-between p-5">
              <h3 style={heading} className="font-bold text-[#0F172A]">{a.name}</h3>
              <span className="flex items-center gap-1.5 text-sm text-[#64748B]">{a.drive ? <Car className="h-4 w-4" /> : <Footprints className="h-4 w-4" />}{a.walk}</span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}

export default Attractions
