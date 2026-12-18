import React, { useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock,Check } from "lucide-react";
import {
  useDismiss,
  labelCls,
  triggerCls,
  popMotion,
  popCls,
  focusRing
} from "../../constants/busSearchCard";
import { TIME_SLOTS } from "../../constants/busConstants";

const TimeField = ({
  id,
  label,
  value,
  onChange,
  open,
  setOpen,
  align = "left",
}) => {
  const ref = useRef(null);
  const listRef = useRef(null);
  useDismiss(ref, open, () => setOpen(null));
  useEffect(() => {
    if (open)
      listRef.current
        ?.querySelector('[aria-selected="true"]')
        ?.scrollIntoView({ block: "center" });
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(open ? null : id)}
        className={triggerCls(open)}
      >
        <Clock className="h-5 w-5 shrink-0 text-[#FF6B35]" />
        <span className="flex-1 text-sm font-bold text-[#0F172A]">{value}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            role="listbox"
            aria-label={label}
            {...popMotion}
            className={`${popCls} max-h-64 w-full min-w-[170px] overflow-y-auto p-2 ${align === "right" ? "right-0 lg:left-0 lg:right-auto" : "left-0"}`}
          >
            {TIME_SLOTS.map((t) => {
              const on = t === value;
              return (
                <li key={t}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={on}
                    onClick={() => {
                      onChange(t);
                      setOpen(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 ${focusRing} ${on ? "bg-[#FF6B35] text-white" : "text-[#0F172A] hover:bg-[#FFF4EC]"}`}
                  >
                    {t} {on && <Check className="h-4 w-4" strokeWidth={3} />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TimeField;
