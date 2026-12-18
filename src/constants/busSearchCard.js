import { useEffect } from "react";

export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const monthStart = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
export const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
export const sameDay = (a, b) => !!a && !!b && a.getTime() === b.getTime();
export const fmtDate = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const fmtWeekday = (d) => d.toLocaleDateString("en-US", { weekday: "long" });
export const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
 
export const focusRing = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100";
export const triggerCls = (open) =>
  `flex h-14 w-full items-center gap-3 rounded-2xl border bg-white px-5 text-left transition-all duration-300 ${focusRing} ${
    open ? "border-[#FF6B35] ring-4 ring-orange-100" : "border-[#E5E7EB] hover:border-slate-300 hover:shadow-md"
  }`;
export const labelCls = "mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]";
export const popCls =
  "absolute top-full z-40 mt-2 rounded-2xl border border-white/70 bg-white/95 shadow-xl shadow-slate-900/15 backdrop-blur-xl";
export const popMotion = {
  initial: { opacity: 0, y: -8, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -8, scale: 0.97 },
  transition: { duration: 0.2, ease: "easeOut" },
};

export function useDismiss(ref, open, onClose) {
  useEffect(() => {
    if (!open) return;
    const down = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose(); };
    const key = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("mousedown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open, onClose, ref]);
}