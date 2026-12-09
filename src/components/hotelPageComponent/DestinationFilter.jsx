import React,{useRef} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import { body } from '../../constants/filterComponent';
import { useLocale,getLocaleData } from '../../context/LocaleContext';

const DestinationFilter = ({ selected, onSelect, regionKey }) => {
  const { locale } = useLocale();
  const { destinations } = getLocaleData(locale.region);

  const refs = useRef({});


  const choose = (name) => {
    onSelect(name);
    refs.current[name]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <div className="relative mb-8" style={body}>
      {/* edge fades hint at horizontal scrolling on small screens */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F8FAFC] to-transparent lg:hidden" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F8FAFC] to-transparent lg:hidden" />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={regionKey}
          role="radiogroup"
          aria-label="Filter rooms by destination"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="-mx-6 flex gap-2.5 overflow-x-auto px-6 py-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {destinations.map((name) => {
            const on = selected === name;
            return (
              <motion.button
                key={name}
                ref={(el) => (refs.current[name] = el)}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => choose(name)}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className={`relative shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-[color,border-color,box-shadow,background-color] duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
                  on
                    ? "border-transparent text-white"
                    : "border-[#E5E7EB] bg-white/80 text-[#64748B] backdrop-blur-md hover:border-[#FF6B35] hover:bg-white hover:text-[#0F172A] hover:shadow-lg hover:shadow-slate-900/5"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="destination-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FF6B35] shadow-lg shadow-orange-500/35"
                  />
                )}
                <span className="relative z-10">{name}</span>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default DestinationFilter
