import React,{useState,useEffect} from 'react'
import { motion,AnimatePresence } from 'framer-motion';
import RoomCard from './RoomCard';
import Section from './Section';
import { stagger,ROOMS } from '../../constants/hotelComponent ';
import DestinationFilter from './DestinationFilter';
import { getLocaleData,useLocale } from '../../context/LocaleContext';

const Rooms = ({ flash }) => {
  const { locale } = useLocale();
  const { destinations, rooms } = getLocaleData(locale.region);
  const [selectedDestination, setSelectedDestination] = useState("Everywhere");

  /* Keep the current filter if the new region has it, otherwise fall back to the first one. */
  const activeDestination = destinations.includes(selectedDestination)
    ? selectedDestination
    : destinations[0];
  useEffect(() => {
    if (selectedDestination !== activeDestination)
      setSelectedDestination(activeDestination);
  }, [selectedDestination, activeDestination]);

  

  return (
    <Section
      id="room-availability"
      className="scroll-mt-[250px]"
      eyebrow="Availability"
      title="Choose your room"
      subtitle="Compare room types, amenities and prices side by side."
    >
      <DestinationFilter
        regionKey={locale.region}
        destinations={destinations}
        selected={activeDestination}
        onSelect={setSelectedDestination}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={locale.region}
          variants={stagger}
          exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
          className="flex flex-col gap-6"
        >
          {rooms.map((r) => (
            <RoomCard key={r.id} room={r} flash={flash} />
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}

export default Rooms
