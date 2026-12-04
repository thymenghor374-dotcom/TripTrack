import React,{useEffect,useState,useRef} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import Popup from './Popup';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import DoneButton from './DoneButton';
import { startOfDay,WEEKDAYS,sameDay,fmtFull } from '../constants/flightDatePicker';
import { heading } from '../constants/homeConstants';

const CalendarPopup = ({ title, start, end, onSelect, onClose, summary = [], align = "left" }) => {
  const today = startOfDay(new Date());
  const [month, setMonth] = useState(() => {
    const base = start || today;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });
  const [dir, setDir] = useState(1);
  const gridRef = useRef(null);

  const y = month.getFullYear();
  const m = month.getMonth();
  const monthKey = `${y}-${m}`;
  const canPrev = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const go = (n) => {
    setDir(n);
    setMonth(new Date(y, m + n, 1));
  };

  const count = new Date(y, m + 1, 0).getDate();
  const cells = [
    ...Array(new Date(y, m, 1).getDay()).fill(null),
    ...Array.from({ length: count }, (_, i) => new Date(y, m, i + 1)),
  ];
  const isOff = (d) => d < today;
  const tabbable =
    (start && start.getFullYear() === y && start.getMonth() === m && !isOff(start) ? start : null) ||
    cells.find((d) => d && !isOff(d)) ||
    null;

  useEffect(() => {
    gridRef.current?.querySelector('[tabindex="0"]')?.focus({ preventScroll: true });
  }, []);

  const onKeyDown = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!step) return;
    const btns = [...gridRef.current.querySelectorAll("button[data-day]:not(:disabled)")];
    const i = btns.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    btns[Math.min(btns.length - 1, Math.max(0, i + step))]?.focus();
  };

  return (
    <Popup label={title} align={align} focusSelf={false} className="w-[22rem] p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#64748B]">{title}</p>
      <div className="mb-3 flex items-center justify-between">
        <motion.button
          type="button"
          onClick={() => go(-1)}
          disabled={!canPrev}
          aria-label="Previous month"
          whileHover={canPrev ? { scale: 1.1 } : undefined}
          whileTap={canPrev ? { scale: 0.92 } : undefined}
          className="grid h-9 w-9 place-items-center rounded-full border border-[#E5E7EB] bg-white text-[#0F172A] transition-colors duration-300 hover:border-slate-400 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:border-[#E5E7EB]"
        >
          <ChevronLeft className="h-4 w-4" />
        </motion.button>
        <p style={heading} aria-live="polite" className="text-base font-bold text-[#0F172A]">
          {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <motion.button
          type="button"
          onClick={() => go(1)}
          aria-label="Next month"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          className="grid h-9 w-9 place-items-center rounded-full border border-[#E5E7EB] bg-white text-[#0F172A] transition-colors duration-300 hover:border-slate-400"
        >
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>

      <div className="mb-1 grid grid-cols-7 text-center text-xs font-semibold text-slate-400" aria-hidden="true">
        {WEEKDAYS.map((w, i) => <span key={i} className="py-1">{w}</span>)}
      </div>

      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={monthKey}
            ref={gridRef}
            role="grid"
            aria-label={month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            onKeyDown={onKeyDown}
            initial={{ opacity: 0, x: dir * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * 30 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-7 gap-y-1"
          >
            {cells.map((d, i) => {
              if (!d) return <div key={`b${i}`} />;
              const isStart = sameDay(d, start);
              const isEnd = !!start && sameDay(d, end);
              const inRange = !!start && !!end && d > start && d < end;
              const sel = isStart || isEnd;
              const off = isOff(d);
              const band = inRange
                ? "bg-orange-50"
                : isStart && end && !sameDay(start, end)
                ? "rounded-l-full bg-orange-50"
                : isEnd
                ? "rounded-r-full bg-orange-50"
                : "";
              return (
                <div key={i} role="gridcell" className={`flex h-10 items-center justify-center ${band}`}>
                  <motion.button
                    type="button"
                    data-day
                    tabIndex={tabbable && sameDay(d, tabbable) ? 0 : -1}
                    disabled={off}
                    aria-label={fmtFull(d)}
                    aria-pressed={sel}
                    onClick={() => onSelect(d)}
                    whileHover={off ? undefined : { scale: 1.08 }}
                    whileTap={off ? undefined : { scale: 0.9 }}
                    className={`h-10 w-10 rounded-full text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
                      off
                        ? "cursor-not-allowed text-slate-300"
                        : sel
                        ? "bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30"
                        : `text-[#0F172A] hover:bg-slate-100 ${sameDay(d, today) ? "ring-1 ring-[#0F172A]/30" : ""}`
                    }`}
                  >
                    {d.getDate()}
                  </motion.button>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
        <div className="flex gap-5">
          {summary.map((item) => (
            <div key={item.label}>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">{item.label}</p>
              <p className="text-sm font-bold text-[#0F172A]">{item.value}</p>
            </div>
          ))}
        </div>
        <DoneButton onClick={onClose} />
      </div>
    </Popup>
  );
}

export default CalendarPopup
