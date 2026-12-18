import React,{useState,useRef} from 'react'
import { MapPin } from 'lucide-react';
import { AnimatePresence,motion } from 'framer-motion';
import { useDismiss,labelCls,triggerCls,popMotion,popCls,focusRing } from '../../constants/busSearchCard';
import { PICKUP_SUGGESTIONS } from '../../constants/busConstants';

const LocationField = ({ id, label, placeholder, open, setOpen }) => {
  const [value, setValue] = useState("");
  const ref = useRef(null);
  useDismiss(ref, open, () => setOpen(null));
  const q = value.trim().toLowerCase();
  const results = PICKUP_SUGGESTIONS.filter((s) => !q || s.name.toLowerCase().includes(q)).slice(0, 6);

  return (
    <div ref={ref} className="relative">
      <label htmlFor={id} className={labelCls}>{label}</label>
      <div className={`${triggerCls(open)} cursor-text`}>
        <MapPin className="h-5 w-5 shrink-0 text-[#FF6B35]" />
        <input
          id={id}
          value={value}
          onChange={(e) => { setValue(e.target.value); setOpen(id); }}
          onFocus={() => setOpen(id)}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-[#0F172A] outline-none placeholder:font-medium placeholder:text-[#94A3B8]"
        />
      </div>
      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul id={`${id}-list`} role="listbox" {...popMotion} className={`${popCls} left-0 w-full min-w-[280px] p-2`}>
            {results.map((s) => (
              <li key={s.name}>
                <button
                  type="button"
                  role="option"
                  aria-selected={value === s.name}
                  onClick={() => { setValue(s.name); setOpen(null); }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 hover:bg-[#FFF4EC] ${focusRing}`}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#F8FAFC] text-[#FF6B35]"><MapPin className="h-4 w-4" /></span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-[#0F172A]">{s.name}</span>
                    <span className="block text-xs text-[#64748B]">{s.sub}</span>
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default LocationField
