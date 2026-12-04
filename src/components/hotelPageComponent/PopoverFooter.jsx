import React from 'react'
import { motion } from 'framer-motion';

const PopoverFooter = ({ text, onDone }) => {
  return (
    <div className="flex items-center justify-between border-t border-[#EEF0F3] pt-4">
      <p className="text-sm font-semibold text-[#0F172A]">{text}</p>
      <motion.button type="button" onClick={onDone} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="rounded-full bg-[#0F172A] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300">
        Done
      </motion.button>
    </div>
  );
}

export default PopoverFooter
