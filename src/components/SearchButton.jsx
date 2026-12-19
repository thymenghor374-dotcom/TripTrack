import React from 'react'
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const SearchButton = ({ className = "", onSearch }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3, scale: 1.02, boxShadow: "0 12px 40px rgba(255,107,53,0.55)" }}
      whileTap={{ scale: 0.98 }}
      className={`flex h-[76px] w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] px-10 text-lg font-bold text-white shadow-xl shadow-orange-500/30 lg:w-auto ${className}`}
      onClick={() => {
        onSearch?.();
      }}
    >
      <Search className="h-6 w-6" /> Search
    </motion.button>
  );
}

export default SearchButton
