import React,{useState} from 'react'
import { AnimatePresence,motion } from 'framer-motion';
import { startOfDay,monthStart,focusRing,WEEKDAYS,sameDay } from '../../constants/busSearchCard';
import { ChevronLeft,ChevronRight } from 'lucide-react';
import { heading } from '../../constants/busConstants';

const CalendarPanel = ({ value, min, onSelect }) => {
  const today = startOfDay(new Date());
  const floor = min && min > today ? min : today;
  const [view, setView] = useState(monthStart(value || floor));
  const [dir, setDir] = useState(1);
  const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
  const cells = [...Array(view.getDay()).fill(null), ...Array.from({ length: count }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))];
  const canPrev = view > monthStart(floor);
  const go = (n) => { setDir(n); setView((v) => addMonths(v, n)); };

  return (
    <div className="p-5">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={!canPrev} onClick={() => go(-1)}
          className={`grid h-10 w-10 place-items-center rounded-full border border-[#E5E7EB] transition-colors duration-300 ${focusRing} ${canPrev ? "hover:border-[#FF6B35] hover:bg-[#FFF4EC]" : "cursor-not-allowed text-slate-300"}`}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="relative h-7 flex-1 overflow-hidden text-center" aria-live="polite">
          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.p key={view.toISOString()} initial={{ opacity: 0, x: dir * 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -20 }} transition={{ duration: 0.2 }} style={heading} className="text-lg font-extrabold text-[#0F172A]">
              {view.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </motion.p>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Next month" onClick={() => go(1)}
          className={`grid h-10 w-10 place-items-center rounded-full border border-[#E5E7EB] transition-colors duration-300 hover:border-[#FF6B35] hover:bg-[#FFF4EC] ${focusRing}`}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-4 grid grid-cols-7 text-center text-xs font-semibold text-[#94A3B8]" aria-hidden="true">
        {WEEKDAYS.map((w) => <span key={w} className="py-2">{w}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((d, i) => {
          if (!d) return <span key={`b${i}`} />;
          const disabled = d < floor;
          const selected = sameDay(d, value);
          const isToday = sameDay(d, today);
          return (
            <div key={d.toISOString()} className="flex justify-center">
              <motion.button
                type="button"
                disabled={disabled}
                aria-pressed={selected}
                aria-label={d.toDateString()}
                onClick={() => onSelect(d)}
                whileHover={disabled || selected ? undefined : { scale: 1.1 }}
                whileTap={disabled ? undefined : { scale: 0.94 }}
                className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold transition-colors duration-200 ${focusRing} ${
                  selected ? "bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30"
                  : disabled ? "cursor-not-allowed text-slate-300"
                  : isToday ? "border-2 border-[#FF6B35] text-[#FF6B35] hover:bg-[#FFF4EC]"
                  : "text-[#0F172A] hover:bg-[#FFF4EC]"
                }`}
              >
                {d.getDate()}
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CalendarPanel
