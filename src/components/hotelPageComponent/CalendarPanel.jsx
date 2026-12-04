import React, { useEffect, useId, useMemo, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  startOfDay,
  monthStart,
  keyOf,
  WEEKDAYS,
  sameDay,
  fmtFull,
  addMonths,
  fmtShort,
  nightsBetween,
} from "../../constants/dateField";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heading } from "../../constants/filterComponent";

const CalendarPanel = ({ initial, mode, onApply }) => {
  const uid = useId().replace(/:/g, "");
  const today = useMemo(() => startOfDay(new Date()), []);
  const [draft, setDraft] = useState({
    start: initial.start,
    end: initial.end,
  });
  const [phase, setPhase] = useState(
    mode === "end" && initial.start ? "end" : "start",
  );
  const [view, setView] = useState(monthStart(initial.start || today));
  const [hover, setHover] = useState(null);
  const [focus, setFocus] = useState(
    initial.start && initial.start >= today ? initial.start : today,
  );
  const [dir, setDir] = useState(1);
  const focusRequest = useRef(true);

  useEffect(() => {
    if (!focusRequest.current) return;
    focusRequest.current = false;
    const t = setTimeout(
      () => document.getElementById(`${uid}-${keyOf(focus)}`)?.focus(),
      30,
    );
    return () => clearTimeout(t);
  }, [focus, view, uid]);

  const pick = (d) => {
    if (phase === "start" || !draft.start || d <= draft.start) {
      setDraft({ start: d, end: null });
      setPhase("end");
    } else {
      setDraft({ ...draft, end: d });
      setPhase("start");
    }
  };

  const goMonth = (n) => {
    setDir(n);
    setView((v) => addMonths(v, n));
  };
  const canPrev = view > monthStart(today);

  const onGridKey = (e) => {
    const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let next = null;
    if (moves[e.key]) next = addDays(focus, moves[e.key]);
    else if (e.key === "Home") next = addDays(focus, -focus.getDay());
    else if (e.key === "End") next = addDays(focus, 6 - focus.getDay());
    else if (e.key === "PageUp")
      next = new Date(
        focus.getFullYear(),
        focus.getMonth() - 1,
        focus.getDate(),
      );
    else if (e.key === "PageDown")
      next = new Date(
        focus.getFullYear(),
        focus.getMonth() + 1,
        focus.getDate(),
      );
    if (!next) return;
    e.preventDefault();
    if (next < today) next = today;
    setDir(next >= view ? 1 : -1);
    setFocus(next);
    setView(monthStart(next));
    focusRequest.current = true;
  };

  const first = view;
  const daysInMonth = new Date(
    view.getFullYear(),
    view.getMonth() + 1,
    0,
  ).getDate();
  const cells = [
    ...Array(first.getDay()).fill(null),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1),
    ),
  ];

  const previewEnd =
    !draft.end && phase === "end" && draft.start && hover && hover > draft.start
      ? hover
      : null;
  const effEnd = draft.end || previewEnd;
  const nights =
    draft.start && draft.end ? nightsBetween(draft.start, draft.end) : 0;

  return (
    <div>
      <div className="flex items-center justify-between">
        <motion.button
          type="button"
          aria-label="Previous month"
          aria-disabled={!canPrev}
          onClick={canPrev ? () => goMonth(-1) : undefined}
          whileHover={canPrev ? { scale: 1.1, x: -2 } : undefined}
          whileTap={canPrev ? { scale: 0.92 } : undefined}
          className={`grid h-10 w-10 place-items-center rounded-full border border-[#E5E7EB] bg-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${canPrev ? "text-[#0F172A] hover:border-[#FF6B35] hover:bg-[#FFF4EC]" : "cursor-not-allowed text-slate-300"}`}
        >
          <ChevronLeft className="h-5 w-5" />
        </motion.button>
        <div
          className="relative h-7 flex-1 overflow-hidden text-center"
          aria-live="polite"
        >
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.p
              key={keyOf(view)}
              custom={dir}
              initial={{ opacity: 0, x: dir * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -20 }}
              transition={{ duration: 0.2 }}
              style={heading}
              className="text-lg font-extrabold text-[#0F172A]"
            >
              {view.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </motion.p>
          </AnimatePresence>
        </div>
        <motion.button
          type="button"
          aria-label="Next month"
          onClick={() => goMonth(1)}
          whileHover={{ scale: 1.1, x: 2 }}
          whileTap={{ scale: 0.92 }}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#E5E7EB] bg-white text-[#0F172A] transition-colors duration-300 hover:border-[#FF6B35] hover:bg-[#FFF4EC] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100"
        >
          <ChevronRight className="h-5 w-5" />
        </motion.button>
      </div>

      <div
        className="mt-4 grid grid-cols-7 text-center text-xs font-semibold text-[#94A3B8]"
        aria-hidden="true"
      >
        {WEEKDAYS.map((w) => (
          <span key={w} className="py-2">
            {w}
          </span>
        ))}
      </div>

      <motion.div
        key={keyOf(view)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        role="grid"
        aria-label={view.toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })}
        onKeyDown={onGridKey}
        onMouseLeave={() => setHover(null)}
        className="grid grid-cols-7"
      >
        {cells.map((d, i) => {
          if (!d) return <span key={`b${i}`} />;
          const disabled = d < today;
          const isStart = sameDay(d, draft.start);
          const isEnd = sameDay(d, draft.end);
          const isPreviewEnd = !draft.end && sameDay(d, previewEnd);
          const inRange =
            effEnd && draft.start && d > draft.start && d < effEnd;
          const band = inRange
            ? "bg-[#FFF4EC]"
            : isStart && effEnd
              ? "bg-[linear-gradient(to_right,transparent_50%,#FFF4EC_50%)]"
              : (isEnd || isPreviewEnd) && draft.start
                ? "bg-[linear-gradient(to_left,transparent_50%,#FFF4EC_50%)]"
                : "";
          const isToday = sameDay(d, today);
          return (
            <div
              key={keyOf(d)}
              role="gridcell"
              className={`flex h-11 items-center justify-center ${band}`}
            >
              <motion.button
                type="button"
                id={`${uid}-${keyOf(d)}`}
                disabled={disabled}
                tabIndex={sameDay(d, focus) ? 0 : -1}
                aria-label={fmtFull(d)}
                aria-pressed={isStart || isEnd}
                aria-current={isToday ? "date" : undefined}
                onClick={() => {
                  setFocus(d);
                  pick(d);
                }}
                onMouseEnter={() => setHover(d)}
                whileHover={
                  disabled || isStart || isEnd ? undefined : { scale: 1.1 }
                }
                whileTap={disabled ? undefined : { scale: 0.94 }}
                className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200 ${
                  isStart || isEnd
                    ? "bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30"
                    : disabled
                      ? "cursor-not-allowed text-slate-300"
                      : isPreviewEnd
                        ? "bg-[#FFD9C7] text-[#0F172A]"
                        : isToday
                          ? "border-2 border-[#FF6B35] text-[#FF6B35] hover:bg-[#FFF4EC]"
                          : "bg-white/0 text-[#0F172A] hover:bg-[#FFF4EC]"
                }`}
              >
                {d.getDate()}
              </motion.button>
            </div>
          );
        })}
      </motion.div>

      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#F8FAFC] px-4 py-3">
        <p className="text-sm font-semibold text-[#0F172A]">
          {draft.start ? fmtShort(draft.start) : "Check-in"}{" "}
          <span className="text-[#FF6B35]">→</span>{" "}
          {draft.end ? fmtShort(draft.end) : "Check-out"}
        </p>
        <motion.span
          key={nights}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`rounded-full px-3 py-1 text-xs font-bold ${nights ? "bg-[#FFF4EC] text-[#FF6B35]" : "bg-slate-100 text-[#94A3B8]"}`}
        >
          {nights
            ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
            : phase === "start"
              ? "Pick check-in"
              : "Pick check-out"}
        </motion.span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            setDraft({ start: null, end: null });
            setPhase("start");
            setHover(null);
          }}
          className="rounded-full px-3 py-2 text-sm font-semibold text-[#64748B] transition-colors duration-300 hover:text-[#FF6B35] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100"
        >
          Clear
        </button>
        <motion.button
          type="button"
          onClick={() => onApply(draft)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="rounded-full bg-[#0F172A] px-7 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300"
        >
          Apply
        </motion.button>
      </div>
    </div>
  );
};

export default CalendarPanel;
