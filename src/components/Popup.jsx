import React,{useRef,useEffect} from 'react'
import { motion } from 'framer-motion';

const Popup = ({ label, align = "left", focusSelf = true, className = "", children }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (focusSelf) ref.current?.focus({ preventScroll: true });
  }, [focusSelf]);
  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      role="dialog"
      aria-label={label}
      initial={{ opacity: 0, y: -10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.97 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`absolute top-full z-50 mt-3 max-w-[calc(100vw-4rem)] rounded-3xl border border-[#E5E7EB] bg-white shadow-2xl shadow-slate-900/15 outline-none ${
        align === "right" ? "right-0" : "left-0"
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default Popup
