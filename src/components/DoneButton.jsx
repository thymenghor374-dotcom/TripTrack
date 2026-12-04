import React from 'react'
import { motion } from 'framer-motion';

const DoneButton = ({ onClick }) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="rounded-full bg-[#0F172A] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-shadow duration-300 hover:shadow-xl"
    >
      Done
    </motion.button>
  );
}

export default DoneButton
