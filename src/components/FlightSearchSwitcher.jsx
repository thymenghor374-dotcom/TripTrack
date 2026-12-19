import React, {useState,useCallback,useEffect,useRef} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import SearchSummaryBar from './SearchSummaryBar';
import { TRANSITION,body } from '../constants/moreDestinationConstant';
import { X } from 'lucide-react';

const FlightSearchSwitcher = ({ summary, children, initiallySearched = false }) => {
  const [hasSearched, setHasSearched] = useState(initiallySearched);
  const [expanded, setExpanded] = useState(false);
  const wrapRef = useRef(null);

  const showCard = !hasSearched || expanded;

  const markSearched = useCallback(() => {
    setHasSearched(true);
    setExpanded(false);
  }, []);

  const collapse = useCallback(() => setExpanded(false), []);

  useEffect(() => {
    if (!hasSearched || !expanded) return;
    const onDown = (e) => {
      const t = e.target;
      if (wrapRef.current?.contains(t)) return;
      if (t instanceof Element && t.closest(POPUP_SELECTOR)) return;
      collapse();
    };
    const onKey = (e) => { if (e.key === "Escape") collapse(); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [hasSearched, expanded, collapse]);

  return (
    <div ref={wrapRef} onSubmit={markSearched}>
      <AnimatePresence initial={false}>
        {showCard ? (
          <motion.div
            key="flight-search-card"
            initial={{ opacity: 0, y: -12, scale: 0.98, height: 0, overflow: "hidden" }}
            animate={{ opacity: 1, y: 0, scale: 1, height: "auto", transitionEnd: { overflow: "visible" } }}
            exit={{ opacity: 0, y: -12, scale: 0.98, height: 0, overflow: "hidden" }}
            transition={TRANSITION}
          >
            {hasSearched && (
              <div className="mb-3 flex justify-end">
                <motion.button
                  type="button"
                  onClick={collapse}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/90 px-4 py-2 text-sm font-semibold text-[#0F172A] shadow-sm backdrop-blur-md transition-colors duration-300 hover:border-[#FF6B35] hover:text-[#FF6B35] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100"
                  style={body}
                >
                  <X className="h-4 w-4" /> Close
                </motion.button>
              </div>
            )}
            {typeof children === "function" ? children({ markSearched }) : children}
          </motion.div>
        ) : (
          <motion.div
            key="flight-search-summary"
            initial={{ opacity: 0, y: 12, scale: 0.98, height: 0, overflow: "hidden" }}
            animate={{ opacity: 1, y: 0, scale: 1, height: "auto", transitionEnd: { overflow: "visible" } }}
            exit={{ opacity: 0, y: -10, scale: 0.98, height: 0, overflow: "hidden" }}
            transition={TRANSITION}
            className="py-1.5"
          >
            <SearchSummaryBar {...summary} onClick={() => setExpanded(true)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FlightSearchSwitcher
