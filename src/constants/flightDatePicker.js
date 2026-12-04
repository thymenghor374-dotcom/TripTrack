import { Armchair, Star, Briefcase, Crown } from "lucide-react";
import { useEffect } from "react";

/* ---------- Shared date helpers ---------- */
export const startOfDay = (d) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const sameDay = (a, b) =>
  !!a &&
  !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
export const fmtDate = (d) =>
  d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export const fmtWeekday = (d) =>
  d.toLocaleDateString("en-US", { weekday: "long" });
export const fmtFull = (d) =>
  d.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
export const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

/* ---------- Shared field primitives ---------- */
export const fieldBox =
  "flex h-[76px] w-full items-center gap-3 rounded-2xl border bg-white px-4 text-left shadow-sm transition-all duration-300 focus-visible:outline-none";
export const fieldState = (open) =>
  open
    ? "border-[#FF6B35] shadow-md ring-4 ring-orange-100"
    : "border-[#E5E7EB] hover:border-slate-300 hover:shadow-md focus-visible:border-[#FF6B35] focus-visible:ring-4 focus-visible:ring-orange-100";
export const labelCls =
  "block text-[11px] font-semibold uppercase tracking-wide text-[#64748B]";

export function useDismiss(ref, open, onClose, returnFocusRef) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        returnFocusRef?.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}

export const CABINS = [
  { id: "Economy", icon: Armchair },
  { id: "Premium Economy", icon: Star },
  { id: "Business", icon: Briefcase },
  { id: "First Class", icon: Crown },
];
