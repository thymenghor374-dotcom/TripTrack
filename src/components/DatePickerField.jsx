import React,{useState,useRef} from 'react'
import FieldWrap from './FieldWrap';
import { useDismiss } from '../constants/flightDatePicker';
import { AnimatePresence,motion } from 'framer-motion';
import IconChip from './IconChip';
import { fieldBox,fieldState,labelCls,fmtDate,fmtWeekday } from '../constants/flightDatePicker';
import { Calendar } from 'lucide-react';
import CalendarPopup from './CalendarPopup';


const DatePickerField = ({
  id, label, value, onSelect, open, onOpenChange, rangeStart, rangeEnd, summary, className = "", align = "left", ref,
}) => {
  const [innerOpen, setInnerOpen] = useState(false);
  const [innerVal, setInnerVal] = useState(null);
  const isOpen = open ?? innerOpen;
  const setOpen = onOpenChange ?? setInnerOpen;
  const val = value === undefined ? innerVal : value;
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const setRefs = (node) => {
    wrapRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  useDismiss(wrapRef, isOpen, () => setOpen(false), triggerRef);

  const select = (d) => {
    if (value === undefined) setInnerVal(d);
    onSelect?.(d);
    if (open === undefined) setOpen(false);
  };

  return (
    <FieldWrap ref={setRefs} className={className}>
      <motion.button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        className={`${fieldBox} ${fieldState(isOpen)}`}
      >
        <IconChip icon={Calendar} />
        <span className="min-w-0 flex-1">
          <span className={labelCls}>{label}</span>
          <span className={`mt-0.5 block truncate text-sm font-semibold ${val ? "text-[#0F172A]" : "text-slate-400"}`}>
            {val ? fmtDate(val) : "Add date"}
          </span>
          <span className="block text-xs text-[#64748B]">{val ? fmtWeekday(val) : "\u00a0"}</span>
        </span>
      </motion.button>
      <AnimatePresence>
        {isOpen && (
          <CalendarPopup
            title={`Select ${label.toLowerCase()} date`}
            start={rangeStart !== undefined ? rangeStart : val}
            end={rangeEnd !== undefined ? rangeEnd : null}
            onSelect={select}
            onClose={() => setOpen(false)}
            align={align}
            summary={summary ?? [{ label, value: val ? fmtDate(val) : "Select date" }]}
          />
        )}
      </AnimatePresence>
    </FieldWrap>
  );
}

export default DatePickerField
