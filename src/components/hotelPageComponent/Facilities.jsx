import React from 'react'
import { motion } from 'framer-motion';
import Section from './Section';
import { FACILITIES,stagger,fadeUp } from '../../constants/hotelComponent ';
import { body } from '../../constants/filterComponent';

const Facilities = () => {
   return (
    <Section eyebrow="On site" title="Hotel facilities">
      <motion.ul variants={stagger} className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {FACILITIES.map(({ icon: Icon, label }) => (
          <motion.li key={label} variants={fadeUp} className="group flex flex-col items-center gap-3 rounded-3xl border border-[#E5E7EB] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" style={body}>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#FFF4EC] text-[#FF6B35] transition-all duration-300 group-hover:bg-[#FF6B35] group-hover:text-white"><Icon className="h-6 w-6" /></span>
            <span className="text-sm font-semibold text-[#0F172A]">{label}</span>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

export default Facilities
