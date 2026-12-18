import React,{useRef} from 'react'
import { AnimatePresence,motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import {
  useDismiss,
  labelCls,
  triggerCls,
  popMotion,
  popCls,
  fmtDate,
  fmtWeekday
} from "../../constants/busSearchCard";
import CalendarPanel from './CalendarPanel';

const DateField = ({ id, label, value, min, onChange, open, setOpen, align = "left" }) => {
  const ref = useRef(null);
  useDismiss(ref, open, () => setOpen(null));
  return (
    <div ref={ref} className="relative">
      <label htmlFor={id} className={labelCls}>{label}</label>
      <button id={id} type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(open ? null : id)} className={triggerCls(open)}>
        <Calendar className="h-5 w-5 shrink-0 text-[#FF6B35]" />
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-sm font-bold leading-tight ${value ? "text-[#0F172A]" : "text-[#94A3B8]"}`}>{value ? fmtDate(value) : "Add date"}</span>
          <span className="block truncate text-[11px] font-medium leading-tight text-[#64748B]">{value ? fmtWeekday(value) : "Select date"}</span>
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label={`Choose ${label.toLowerCase()}`} {...popMotion}
            className={`${popCls} w-[min(21rem,calc(100vw-3rem))] ${align === "right" ? "right-0 lg:left-0 lg:right-auto" : "left-0"}`}>
            <CalendarPanel value={value} min={min} onSelect={(d) => { onChange(d); setOpen(null); }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DateField
