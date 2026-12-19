import React,{useRef,useState} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import { useDismiss,fieldBox,fieldState,labelCls } from '../constants/flightDatePicker';
import FieldWrap from './FieldWrap';
import IconChip from './IconChip';
import { Users,ChevronDown } from 'lucide-react';
import Popup from './Popup';
import CounterRow from './CounterRow';
import DoneButton from './DoneButton';

const GuestSelector = ({ className = "" }) => {
  const [open, setOpen] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  useDismiss(wrapRef, open, () => setOpen(false), triggerRef);

  const total = adults + children;
  const summary =
    `${adults} Adult${adults > 1 ? "s" : ""}` +
    (children ? ` • ${children} Child${children > 1 ? "ren" : ""}` : "");

  return (
    <FieldWrap ref={wrapRef} className={className}>
      <motion.button
        ref={triggerRef}
        id="guests"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        className={`${fieldBox} ${fieldState(open)}`}
      >
        <IconChip icon={Users} />
        <span className="min-w-0 flex-1">
          <span className={labelCls}>Guests</span>
          <span className="mt-0.5 block truncate text-sm font-semibold text-[#0F172A]">{summary}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </motion.button>
      <AnimatePresence>
        {open && (
          <Popup label="Select guests" className="w-full min-w-[19rem] px-5 pb-5 pt-1 lg:w-[22rem]">
            <CounterRow title="Adults" description="Ages 18+" value={adults} min={1} max={9} onChange={setAdults} />
            <div className="h-px bg-[#E5E7EB]" />
            <CounterRow title="Children" description="0–17 years" value={children} min={0} max={9} onChange={setChildren} />
            <div className="h-px bg-[#E5E7EB]" />
            <div className="flex items-center justify-between pt-4">
              <p className="text-sm font-semibold text-[#0F172A]">Total Guests: {total}</p>
              <DoneButton onClick={() => setOpen(false)} />
            </div>
          </Popup>
        )}
      </AnimatePresence>
    </FieldWrap>
  );
}

export default GuestSelector
