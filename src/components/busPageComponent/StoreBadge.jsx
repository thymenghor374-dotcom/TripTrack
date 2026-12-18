import React from 'react'
import { motion } from 'framer-motion';
import { heading } from '../../constants/busConstants';

const StoreBadge = ({ icon: Icon, small, big }) => {
  return (
    <motion.a
      href="#top"
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="flex items-center gap-3 rounded-2xl border border-white/25 bg-black px-5 py-3 text-white shadow-xl transition-shadow duration-300 hover:shadow-2xl hover:shadow-orange-500/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50"
    >
      <Icon className="h-7 w-7" />
      <span className="leading-tight">
        <span className="block text-[10px] uppercase tracking-wider text-white/70">{small}</span>
        <span style={heading} className="block text-base font-bold">{big}</span>
      </span>
    </motion.a>
  );
}

export default StoreBadge
