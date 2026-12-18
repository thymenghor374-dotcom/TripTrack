import React,{useState} from 'react'
import { motion } from 'framer-motion';
import {
  QUICK_NAV,
  scrollToId,
  sectionReveal,
  body,
  heading,
} from "../../constants/busConstants";

const QuickNavigation = () => {
  const [active, setActive] = useState(null);

  const go = (id) => {
    setActive(id);
    scrollToId(id);
  };

  return (
    <motion.section {...sectionReveal} className="mx-auto max-w-7xl px-6 py-6 lg:px-12" style={body}>
      <nav aria-label="Quick navigation" className="rounded-3xl border border-white/70 bg-white/80 p-2 shadow-xl shadow-slate-900/5 backdrop-blur-xl">
        <ul className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-6 [&::-webkit-scrollbar]:hidden">
          {QUICK_NAV.map(({ id, icon: Icon, label, stat }) => {
            const on = active === id;
            return (
              <li key={id} className="shrink-0 lg:shrink">
                <button
                  type="button"
                  onClick={() => go(id)}
                  className="group relative flex w-full min-w-[190px] items-center gap-3 rounded-2xl px-4 py-3.5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 lg:min-w-0"
                >
                  {on && (
                    <motion.span layoutId="quick-nav-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} aria-hidden="true" className="absolute inset-1 rounded-2xl bg-[#FFF4EC] ring-1 ring-[#FF6B35]/30" />
                  )}
                  <span className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${on ? "bg-[#FF6B35] text-white" : "bg-[#F8FAFC] text-[#64748B] group-hover:bg-[#FFF4EC] group-hover:text-[#FF6B35]"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="relative min-w-0">
                    <span style={heading} className={`block truncate text-sm font-bold transition-colors duration-300 ${on ? "text-[#FF6B35]" : "text-[#0F172A] group-hover:text-[#FF6B35]"}`}>{label}</span>
                    <span className="block truncate text-xs font-medium text-[#64748B]">{stat}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </motion.section>
  );
}

export default QuickNavigation
