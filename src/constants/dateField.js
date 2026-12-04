import { useEffect,useState } from "react";

export const DAY_MS = 86400000;
export const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
export const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const monthStart = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
export const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
export const sameDay = (a, b) => !!a && !!b && a.getTime() === b.getTime();
export const keyOf = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const nightsBetween = (a, b) => Math.round((b - a) / DAY_MS);
export const fmtLong = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const fmtDay = (d) => d.toLocaleDateString("en-US", { weekday: "long" });
export const fmtShort = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
export const fmtFull = (d) => d.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 639px)");
    const update = () => setMobile(q.matches);
    update();
    q.addEventListener("change", update);
    return () => q.removeEventListener("change", update);
  }, []);
  return mobile;
}