import React,{useState} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import { BUS_CATEGORIES,BUS_DEALS,sectionReveal,body,heading } from '../../constants/busConstants';
import DealCard from './DealCard';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const BusDeals = () => {
  const [category, setCategory] = useState("Show All");
  const deals = category === "Show All" ? BUS_DEALS : BUS_DEALS.filter((d) => d.category === category);

  return (
    <motion.section id="bus-deals" {...sectionReveal} className="mx-auto max-w-7xl scroll-mt-28 px-6 py-14 lg:px-12" style={body}>
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B35]">Top deals</p>
        <h2 style={heading} className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">Cheap bus hire deals near you</h2>
        <p className="mt-3 text-[#64748B]">Handpicked buses from verified operators, all with a professional driver included.</p>
      </div>

      <div role="radiogroup" aria-label="Filter by bus type" className="-mx-6 mb-10 flex gap-2.5 overflow-x-auto px-6 py-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {BUS_CATEGORIES.map((c) => {
          const on = category === c;
          return (
            <motion.button
              key={c}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setCategory(c)}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className={`relative shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-[color,border-color,box-shadow,background-color] duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${
                on ? "border-transparent text-white" : "border-[#E5E7EB] bg-white/80 text-[#64748B] backdrop-blur-md hover:border-[#FF6B35] hover:bg-white hover:text-[#0F172A] hover:shadow-lg hover:shadow-slate-900/5"
              }`}
            >
              {on && <motion.span layoutId="bus-filter-pill" aria-hidden="true" transition={{ type: "spring", stiffness: 420, damping: 32 }} className="absolute inset-0 rounded-full bg-[#FF6B35] shadow-lg shadow-orange-500/35" />}
              <span className="relative z-10">{c}</span>
            </motion.button>
          );
        })}

      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {deals.map((d) => <DealCard key={d.id} deal={d} />)}
        </AnimatePresence>
      </motion.div>
      <Link to="/more/flights" style={body} className="inline-flex items-center mt-10 gap-2 rounded-full border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition-all duration-300 hover:border-[#FF6B35] hover:text-[#FF6B35] hover:shadow-md">
          More Details <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.section>
    
  );
}

export default BusDeals
