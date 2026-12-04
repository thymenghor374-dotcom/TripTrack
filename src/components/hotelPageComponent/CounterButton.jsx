import React from 'react'
import { motion } from 'framer-motion';

const CounterButton = ({ kind, label, disabled, onClick }) => {
  const Icon = kind === "plus" ? Plus : Minus;
  return (
    <motion.button
      type="button"
      aria-label={label}
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      whileHover={disabled ? undefined : { scale: 1.1 }}
      whileTap={disabled ? undefined : { scale: 0.92 }}
      className={`grid h-9 w-9 place-items-center rounded-full border bg-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
        disabled
          ? "cursor-not-allowed border-[#E5E7EB] text-slate-300"
          : "border-[#E5E7EB] text-[#0F172A] hover:border-[#FF6B35] hover:bg-[#FFF4EC] hover:text-[#FF6B35] hover:shadow-md hover:shadow-orange-500/15"
      }`}
    >
      <Icon className="h-4 w-4" strokeWidth={2.5} />
    </motion.button>
  );
}

export default CounterButton
