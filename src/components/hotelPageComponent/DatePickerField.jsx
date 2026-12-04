import React,{useRef,useEffect} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import { useIsMobile,fmtLong,fmtDay } from '../../constants/dateField';
import { Calendar } from 'lucide-react';
import CalendarPanel from './CalendarPanel';

const DatePickerField = ({ id, label, date, mode, range, onApply, open, onToggle, onClose, align = "left" }) => {
  const wrap = useRef(null);
  const trigger = useRef(null);
  const panel = useRef(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      const t = e.target;
      if (wrap.current?.contains(t) || panel.current?.contains(t)) return;
      onClose();
    };
    const onKey = (e) => { if (e.key === "Escape") { onClose(); trigger.current?.focus(); } };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const trap = (e) => {
    if (e.key !== "Tab" || !panel.current) return;
    const items = panel.current.querySelectorAll('button:not(:disabled):not([tabindex="-1"]):not([aria-disabled="true"])');
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const card = (
    <motion.div
      ref={panel}
      id={`${id}-panel`}
      role="dialog"
      aria-modal={isMobile}
      aria-label={`Choose ${label.toLowerCase()} date`}
      onKeyDown={trap}
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.97 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`z-50 w-full max-w-[440px] rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-slate-900/15 backdrop-blur-xl sm:w-[420px] ${isMobile ? "" : `absolute top-full mt-2 ${align === "right" ? "right-0 lg:left-0 lg:right-auto" : "left-0"}`}`}
    >
      <CalendarPanel initial={range} mode={mode} onApply={onApply} />
    </motion.div>
  );

  return (
    <div ref={wrap} className="group relative">
      <label htmlFor={id} className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">{label}</label>
      <button
        ref={trigger}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        className={`flex h-14 w-full items-center gap-3 rounded-2xl border bg-white px-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
          open ? "border-[#FF6B35] ring-4 ring-orange-100" : "border-[#E5E7EB] hover:border-slate-300 hover:shadow-md"
        }`}
      >
        <Calendar className="h-5 w-5 shrink-0 text-[#FF6B35]" />
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-sm font-bold leading-tight ${date ? "text-[#0F172A]" : "text-[#94A3B8]"}`}>{date ? fmtLong(date) : "Add date"}</span>
          <span className="block truncate text-[11px] font-medium leading-tight text-[#64748B]">{date ? fmtDay(date) : "Select date"}</span>
        </span>
      </button>
      {isMobile
        ? createPortal(
            <AnimatePresence>
              {open && (
                <motion.div key="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-[#0F172A]/40 p-4 backdrop-blur-sm" style={body}>
                  {card}
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )
        : <AnimatePresence>{open && card}</AnimatePresence>}
    </div>
  );
}

export default DatePickerField
