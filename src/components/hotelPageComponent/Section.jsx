import React from 'react'
import { motion } from 'framer-motion';
import { fadeUp } from '../../constants/hotelComponent ';
import { body,heading } from '../../constants/filterComponent';

const Section = ({ id, eyebrow, title, subtitle, children, className = "" }) => {
  return (
    <motion.section
      id={id}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className={`mx-auto max-w-7xl px-6 py-12 lg:px-12 ${className}`}
    >
      <div className="mb-8">
        {eyebrow && <p style={body} className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">{eyebrow}</p>}
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A]">{title}</h2>
        {subtitle && <p style={body} className="mt-2 text-[#64748B]">{subtitle}</p>}
      </div>
      {children}
    </motion.section>
  );
}

export default Section
