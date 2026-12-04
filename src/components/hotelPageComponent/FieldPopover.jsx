import React,{useRef,useEffect} from "react";
import { ChevronDown } from "lucide-react";
import { motion,AnimatePresence } from "framer-motion";

const FieldPopover = ({
  id,
  label,
  icon: Icon,
  summary,
  dialogLabel,
  open,
  onToggle,
  onClose,
  align = "left",
  children,
}) => {
  const wrap = useRef(null);
  const trigger = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) onClose();
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        trigger.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    const t = setTimeout(
      () => panel.current?.querySelector("button")?.focus(),
      30,
    );
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  const trap = (e) => {
    if (e.key !== "Tab" || !panel.current) return;
    const items = panel.current.querySelectorAll("button");
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div ref={wrap} className="group relative">
      <label
        htmlFor={id}
        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#64748B]"
      >
        {label}
      </label>
      <button
        ref={trigger}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        className={`flex h-14 w-full items-center gap-3 rounded-2xl border bg-white px-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
          open
            ? "border-[#FF6B35] ring-4 ring-orange-100"
            : "border-[#E5E7EB] hover:border-slate-300 hover:shadow-md"
        }`}
      >
        <Icon className="h-5 w-5 shrink-0 text-[#FF6B35]" />
        <span className="flex-1 truncate text-sm font-semibold text-[#0F172A]">
          {summary}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id={`${id}-panel`}
            role="dialog"
            aria-label={dialogLabel}
            onKeyDown={trap}
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`absolute top-full z-40 mt-2 w-[min(20rem,calc(100vw-3rem))] rounded-2xl border border-[#E5E7EB] bg-white/90 px-5 pb-5 pt-1 shadow-xl shadow-slate-900/15 backdrop-blur-xl ${align === "right" ? "right-0 lg:left-0 lg:right-auto" : "left-0"}`}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FieldPopover;
