import React,{useState,useCallback} from 'react'
import { motion } from 'framer-motion';
import { Calendar,Users,BedDouble,Search } from 'lucide-react';
import { body } from '../../constants/filterComponent';
import { QUICK_FILTERS } from '../../constants/hotelComponent ';
import FieldPopover from './FieldPopover';
import PopoverFooter from './PopoverFooter';
import CounterRow from './CounterRow';
import DatePickerField from './DatePickerField';

const StickySearch = () => {
  const [activeFilters, setActiveFilters] = useState(["Free Cancellation"]);
  const [open, setOpen] = useState(null); // "checkin" | "checkout" | "guests" | "rooms" | null
  const [range, setRange] = useState({ start: null, end: null });
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  const closePopup = useCallback(() => setOpen(null), []);
  const toggle = (id) => setOpen((o) => (o === id ? null : id));

  const totalGuests = adults + children;
  const guestSummary = children > 0
    ? `${adults} ${adults === 1 ? "Adult" : "Adults"} • ${children} ${children === 1 ? "Child" : "Children"}`
    : `${adults} ${adults === 1 ? "Guest" : "Guests"}`;
  const roomSummary = `${rooms} ${rooms === 1 ? "Room" : "Rooms"}`;

  const applyDates = (draft) => { setRange(draft); closePopup(); };

  return (
    <div className="sticky top-[72px] z-30 px-4 py-3 lg:px-12" style={body}>
      <div className="mx-auto max-w-7xl rounded-[1.75rem] border border-white/70 bg-white/80 p-5 shadow-xl shadow-slate-900/10 backdrop-blur-xl lg:p-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-[repeat(4,1fr)_auto]">
          <DatePickerField id="checkin" label="Check-in" mode="start" date={range.start} range={range} onApply={applyDates} open={open === "checkin"} onToggle={() => toggle("checkin")} onClose={closePopup} />
          <DatePickerField id="checkout" label="Check-out" mode="end" date={range.end} range={range} onApply={applyDates} open={open === "checkout"} onToggle={() => toggle("checkout")} onClose={closePopup} align="right" />

          <FieldPopover id="guests" label="Guests" icon={Users} summary={guestSummary} dialogLabel="Select guests" open={open === "guests"} onToggle={() => toggle("guests")} onClose={closePopup}>
            <CounterRow id="adults" title="Adults" subtitle="Ages 18+" value={adults} min={1} max={20} onChange={setAdults} />
            <div className="h-px bg-[#EEF0F3]" />
            <CounterRow id="children" title="Children" subtitle="Ages 0–17" value={children} min={0} max={10} onChange={setChildren} />
            <PopoverFooter text={`Total Guests: ${totalGuests}`} onDone={closePopup} />
          </FieldPopover>

          <FieldPopover id="rooms" label="Rooms" icon={BedDouble} summary={roomSummary} dialogLabel="Select rooms" align="right" open={open === "rooms"} onToggle={() => toggle("rooms")} onClose={closePopup}>
            <CounterRow id="rooms-count" title="Rooms" subtitle="Up to 10 rooms" value={rooms} min={1} max={10} onChange={setRooms} />
            <PopoverFooter text={roomSummary} onDone={closePopup} />
          </FieldPopover>

          <div className="col-span-2 flex flex-col justify-end lg:col-span-1">
            <span className="mb-1.5 hidden h-[17px] lg:block" aria-hidden="true" />
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.03, boxShadow: "0 14px 36px rgba(255,107,53,0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-[#FF8F5C] px-9 text-base font-semibold text-white shadow-xl shadow-orange-500/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200"
            >
              <Search className="h-5 w-5" strokeWidth={2.5} /> Search
            </motion.button>
          </div>
        </div>

        <div className="-mx-1 mt-4 flex gap-2.5 overflow-x-auto px-2 pb-3 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUICK_FILTERS.map((q) => {
            const on = activeFilters.includes(q);
            return (
              <motion.button key={q} type="button" aria-pressed={on} onClick={() => setActiveFilters((a) => (on ? a.filter((x) => x !== q) : [...a, q]))} whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.96 }}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-100 ${on ? "border-[#FF6B35] bg-[#FF6B35] text-white shadow-md shadow-orange-500/25" : "border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#FF6B35] hover:bg-[#FFF4EC] hover:text-[#0F172A]"}`}>
                {q}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default StickySearch
