import React from 'react'
import { motion } from 'framer-motion';

const FieldWrap = ({ ref, className = "", children }) => {
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`relative focus-within:z-40 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default FieldWrap
