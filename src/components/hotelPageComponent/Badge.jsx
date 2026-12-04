import React from 'react'
import { motion } from 'framer-motion';



const Badge = ({ icon: Icon, children, tone = "bg-emerald-50 text-emerald-700", pulse = 0 }) => {
  return (
    <motion.span
      key={pulse}
      initial={pulse ? { scale: 1, boxShadow: "0 0 0 0 rgba(255,107,53,0)" } : false}
      animate={pulse ? { scale: [1, 1.12, 1], boxShadow: ["0 0 0 0 rgba(255,107,53,0)", "0 0 0 6px rgba(255,107,53,0.35)", "0 0 0 0 rgba(255,107,53,0)"] } : undefined}
      transition={{ duration: 1, ease: "easeInOut" }}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${tone}`}
    >
      {Icon && <Icon className="h-3.5 w-3.5" />} {children}
    </motion.span>
  );
}

export default Badge
