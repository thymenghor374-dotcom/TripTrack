import React,{useState,useRef} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import IconChip from './IconChip';
import { ChevronDown,Armchair } from 'lucide-react';
import FieldWrap from './FieldWrap';
import Popup from './Popup';
import OptionCard from './OptionCard';
import { CABINS,useDismiss,fieldBox,fieldState,labelCls } from '../constants/flightDatePicker';

const CabinSelector = ({ className = "" }) => {
  const [open, setOpen] = useState(false);
  const [cabin, setCabin] = useState("Economy");
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  useDismiss(wrapRef, open, () => setOpen(false), triggerRef);

  return (
    <FieldWrap ref={wrapRef} className={className}>
      <motion.button
        ref={triggerRef}
        id="cabin"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        className={`${fieldBox} ${fieldState(open)}`}
      >
        <IconChip icon={Armchair} />
        <span className="min-w-0 flex-1">
          <span className={labelCls}>Cabin</span>
          <span className="mt-0.5 block truncate text-sm font-semibold text-[#0F172A]">{cabin}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </motion.button>
      <AnimatePresence>
        {open && (
          <Popup label="Select cabin class" align="right" className="w-full min-w-[17rem] p-4 lg:w-[20rem]">
            <div role="radiogroup" aria-label="Cabin class" className="flex flex-col gap-3">
              {CABINS.map((c) => (
                <div key={c.id} className="[&>button]:w-full">
                  <OptionCard
                    label={c.id}
                    icon={c.icon}
                    selected={cabin === c.id}
                    onSelect={() => {
                      setCabin(c.id);
                      setTimeout(() => setOpen(false), 220);
                    }}
                  />
                </div>
              ))}
            </div>
          </Popup>
        )}
      </AnimatePresence>
    </FieldWrap>
  );
}

export default CabinSelector
