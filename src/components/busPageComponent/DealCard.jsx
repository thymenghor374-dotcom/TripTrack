import React from 'react'
import { motion } from 'framer-motion';
import { Star,BadgeCheck,Users,AirVent,Wifi,Luggage,Cog } from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import { heading } from '../../constants/busConstants';
import Spec from './Spec';

const DealCard = ({ deal }) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-slate-900/10"
    >
      <div className="relative h-52 overflow-hidden bg-slate-200">
        <img src={deal.src} alt={deal.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/50 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#0F172A] backdrop-blur-md">{deal.category}</span>
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1.5 text-xs font-bold text-[#0F172A] backdrop-blur-md">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {deal.rating.toFixed(1)}
          <span className="font-medium text-[#64748B]">({deal.reviews})</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <CompanyLogo id={deal.company} />
        <h3 style={heading} className="mt-3 text-xl font-extrabold text-[#0F172A]">{deal.name}</h3>
        <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          <BadgeCheck className="h-3.5 w-3.5" /> Driver Included
        </span>

        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
          <Spec icon={Users}>{deal.seats} seats</Spec>
          <Spec icon={AirVent}>Air Conditioning</Spec>
          <Spec icon={Wifi} muted={!deal.wifi}>Wi-Fi</Spec>
          <Spec icon={Luggage}>{deal.luggage}</Spec>
          <Spec icon={Cog}>{deal.transmission}</Spec>
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-dashed border-[#E5E7EB] pt-5">
          <div>
            <p className="text-xs text-[#64748B]">Daily price</p>
            <p style={heading} className="text-3xl font-extrabold text-[#0F172A]">${deal.price}<span className="text-sm font-medium text-[#64748B]"> / day</span></p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-[#FF6B35] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-orange-500/30 transition-colors duration-300 hover:bg-[#F55A24] hover:shadow-orange-500/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default DealCard
