import React from 'react'
import { motion } from 'framer-motion';
import { HIGHLIGHTS,stagger,fadeUp } from '../../constants/hotelComponent ';
import Section from './Section';
import { body } from '../../constants/filterComponent';
import PulseOverlay from './PulseOverlay';

const Highlights = ({ flash }) => {
  return (
    <Section id="amenities" className="scroll-mt-24" title="Hotel highlights" eyebrow="Why guests love it">
      <motion.ul variants={stagger} className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {HIGHLIGHTS.map(({ icon: Icon, label }) => (
          <motion.li key={label} variants={fadeUp} className="relative flex items-center gap-4 rounded-3xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style={body}>
            <PulseOverlay id={flash?.type === "amenity" && flash.label === label ? flash.id : 0} />
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#FFF4EC] text-[#FF6B35]"><Icon className="h-6 w-6" /></span>
            <span className="text-sm font-semibold text-[#0F172A]">{label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

export default Highlights
