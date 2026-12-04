import React from 'react'
import CounterButton from '../CounterButton';
import { AnimatePresence,motion } from 'framer-motion';
import { heading } from '../../constants/filterComponent';

const CounterRow = ({ id, title, subtitle, value, min, max, onChange }) => {
  return (
    <div role="group" aria-labelledby={`${id}-title`} className="flex items-center justify-between gap-4 py-4">
      <div>
        <p id={`${id}-title`} style={heading} className="text-base font-bold text-[#0F172A]">{title}</p>
        {subtitle && <p className="mt-0.5 text-sm text-[#64748B]">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <CounterButton kind="minus" label={`Decrease ${title.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} />
        <span className="relative grid h-7 w-8 place-items-center overflow-hidden text-base font-bold text-[#0F172A]" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={value} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.18 }}>
              {value}
            </motion.span>
          </AnimatePresence>
        </span>
        <CounterButton kind="plus" label={`Increase ${title.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} />
      </div>
    </div>
  );
}

export default CounterRow
