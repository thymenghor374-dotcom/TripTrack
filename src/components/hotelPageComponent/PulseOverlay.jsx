import React from 'react'
import { motion } from 'framer-motion';

const PulseOverlay = ({ id }) => {
  if (!id) return null;
  return (
    <motion.span
      key={id}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0.2, 1, 0] }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="pointer-events-none absolute inset-0 z-10 rounded-3xl bg-[#FF6B35]/10 ring-4 ring-inset ring-[#FF6B35]/50"
    />
  );
}

export default PulseOverlay
