import React from 'react'
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const CheckMark = ({ className = "" }) => {
  return (
    <motion.span
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 26 }}
      className={className}
    >
      <Check className="size-full" strokeWidth={3} />
    </motion.span>
  );
}

export default CheckMark
