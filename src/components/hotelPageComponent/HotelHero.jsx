import React, { useState } from "react";
import { motion } from "framer-motion";
import ReserveButton from "./ReserveButton";
import { body } from "../../constants/filterComponent";
import { stagger,fadeUp } from "../../constants/hotelComponent ";
import Stars from "./Stars";
import { heading } from "../../constants/filterComponent";
import { Heart,MapPin,Check,ArrowRight } from "lucide-react";

const HotelHero = ({chips}) => {
  const [saved, setSaved] = useState(false);
  return (
    <section className="mx-auto max-w-7xl px-6 pt-8 lg:px-12" style={body}>
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3"><Stars /><span className="rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-bold text-[#FF6B35]">5-star luxury</span></div>
              <h1 style={heading} className="mt-3 text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">Lumière Riverside Hotel</h1>
            </div>
            <motion.button
              type="button"
              aria-pressed={saved}
              onClick={() => setSaved((v) => !v)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${saved ? "border-[#FF6B35] bg-[#FFF4EC] text-[#FF6B35]" : "border-[#E5E7EB] bg-white text-[#0F172A] hover:border-slate-300 hover:shadow-md"}`}
            >
              <Heart className={`h-4 w-4 ${saved ? "fill-[#FF6B35]" : ""}`} /> {saved ? "Saved" : "Save to Wishlist"}
            </motion.button>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="flex items-center gap-2"><span style={heading} className="grid h-10 min-w-10 place-items-center rounded-xl rounded-bl-sm bg-[#0F172A] px-2 text-base font-extrabold text-white">9.2</span><span><strong className="block text-[#0F172A]">Exceptional</strong><span className="text-[#64748B]">2,184 reviews</span></span></span>
            <span className="flex items-center gap-2 text-[#64748B]"><MapPin className="h-4 w-4 text-[#FF6B35]" /> Sisowath Quay, Daun Penh, Phnom Penh, Cambodia</span>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-7">{chips}</motion.div>
        </motion.div>

        <motion.aside initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} aria-label="Booking summary" className="rounded-3xl border border-white/60 bg-white/80 p-7 shadow-2xl backdrop-blur-xl">
          <p className="text-sm font-medium text-[#64748B]">Price starts from</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-base font-medium text-slate-400 line-through">$189</span>
            <span style={heading} className="text-5xl font-extrabold text-[#0F172A]">$142</span>
            <span className="text-sm text-[#64748B]">per night</span>
          </div>
          <p className="mt-1 text-xs text-[#64748B]">Taxes and fees included</p>
          <ul className="mt-5 space-y-2.5 text-sm text-[#64748B]">
            {["Free cancellation", "No prepayment needed", "Breakfast included"].map((x) => (
              <li key={x} className="flex items-center gap-2.5"><span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-100 text-emerald-600"><Check className="h-3 w-3" strokeWidth={3.5} /></span>{x}</li>
            ))}
          </ul>
          <ReserveButton className="mt-6 w-full text-lg">Reserve <ArrowRight className="h-5 w-5" /></ReserveButton>
          <p className="mt-3 text-center text-xs text-[#64748B]">You won&rsquo;t be charged yet</p>
        </motion.aside>
      </div>
    </section>
  );
};

export default HotelHero;
