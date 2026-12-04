import React from 'react'
import { motion } from 'framer-motion';

const ReserveButton = ({ children = "Reserve", className = "" }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`flex items-center justify-center gap-2 rounded-full bg-[#FF6B35] px-7 py-3.5 font-semibold text-white shadow-xl shadow-orange-500/30 transition-shadow duration-300 hover:bg-[#F55A24] hover:shadow-2xl hover:shadow-orange-500/50 ${className}`}
    >
      {children}
    </motion.button>
  );
}

export default ReserveButton
