import React,{useState} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import LocationField from './LocationField';
import OptionCheckbox from './OptionCheckbox';
import { Search } from 'lucide-react';
import { body } from '../../constants/filterComponent';
import DateField from './DateField';
import TimeField from './TimeField';
import { focusRing } from '../../constants/busSearchCard';
import { UserCheck,CornerUpRight } from 'lucide-react';

const BusSearchCard = ({ embedded = false }) => {
  const [open, setOpen] = useState(null);
  const [pickupDate, setPickupDate] = useState(null);
  const [dropDate, setDropDate] = useState(null);
  const [pickupTime, setPickupTime] = useState("09:00 AM");
  const [dropTime, setDropTime] = useState("06:00 PM");
  const [driver, setDriver] = useState(false);
  const [differentReturn, setDifferentReturn] = useState(false);

  const choosePickup = (d) => {
    setPickupDate(d);
    if (dropDate && dropDate < d) setDropDate(null);
  };

  return (
    <section
      aria-label="Bus hire search"
      className={embedded ? "w-full" : "relative z-20 mx-auto -mt-14 max-w-7xl px-6 lg:px-12"}
      style={body}
    >
      <motion.form
        onSubmit={(e) => e.preventDefault()}
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-2xl backdrop-blur-xl sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_.85fr_1fr_.85fr_auto]">
          <div className="sm:col-span-2 lg:col-span-1">
            <LocationField
              id="pickup-location"
              label="Pickup Location"
              placeholder="Pickup location"
              open={open === "pickup-location"}
              setOpen={setOpen}
            />
          </div>
          <DateField
            id="pickup-date"
            label="Pickup Date"
            value={pickupDate}
            onChange={choosePickup}
            open={open === "pickup-date"}
            setOpen={setOpen}
          />
          <TimeField
            id="pickup-time"
            label="Pickup Time"
            value={pickupTime}
            onChange={setPickupTime}
            open={open === "pickup-time"}
            setOpen={setOpen}
            align="right"
          />
          <DateField
            id="dropoff-date"
            label="Drop-off Date"
            value={dropDate}
            min={pickupDate}
            onChange={setDropDate}
            open={open === "dropoff-date"}
            setOpen={setOpen}
          />
          <TimeField
            id="dropoff-time"
            label="Drop-off Time"
            value={dropTime}
            onChange={setDropTime}
            open={open === "dropoff-time"}
            setOpen={setOpen}
            align="right"
          />

          <div className="sticky bottom-4 z-30 flex flex-col justify-end sm:col-span-2 lg:static lg:col-span-1">
            <span
              className="mb-1.5 hidden h-[17px] lg:block"
              aria-hidden="true"
            />
            <motion.button
              type="submit"
              whileHover={{
                y: -3,
                scale: 1.03,
                boxShadow: "0 14px 36px rgba(255,107,53,0.5)",
              }}
              whileTap={{ scale: 0.97 }}
              className={`flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#FF6B35] to-[#FF8F5C] px-9 text-base font-semibold text-white shadow-xl shadow-orange-500/30 ${focusRing}`}
            >
              <Search className="h-5 w-5" strokeWidth={2.5} /> Search
            </motion.button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {differentReturn && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="-mx-1 overflow-visible px-1"
            >
              <div className="pt-4 lg:max-w-[42%]">
                <LocationField
                  id="dropoff-location"
                  label="Drop-off Location"
                  placeholder="Drop-off location"
                  open={open === "dropoff-location"}
                  setOpen={setOpen}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 grid gap-4 border-t border-[#E5E7EB]/80 pt-6 md:grid-cols-2">
          <OptionCheckbox
            id="opt-driver"
            checked={driver}
            onChange={setDriver}
            icon={UserCheck}
            title="Experienced driver (10–30 years)"
            text="Professional licensed drivers with extensive experience."
          />
          <OptionCheckbox
            id="opt-return"
            checked={differentReturn}
            onChange={setDifferentReturn}
            icon={CornerUpRight}
            title="Return to a different location"
            text="Drop the bus off at another destination."
          />
        </div>
      </motion.form>
    </section>
  );
}

export default BusSearchCard
