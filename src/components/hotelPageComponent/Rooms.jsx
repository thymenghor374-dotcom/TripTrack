import React,{useState} from 'react'
import { motion } from 'framer-motion';
import RoomCard from './RoomCard';
import Section from './Section';
import { stagger,ROOMS } from '../../constants/hotelComponent ';
import DestinationFilter from './DestinationFilter';

const Rooms = ({ flash }) => {
  const [selectedDestination, setSelectedDestination] = useState("Kampot");

  return (
    <Section
      id="room-availability"
      className="scroll-mt-[250px]"
      eyebrow="Availability"
      title="Choose your room"
      subtitle="Compare room types, amenities and prices side by side."
    >
      <DestinationFilter selected={selectedDestination} onSelect={setSelectedDestination} />

      <motion.div variants={stagger} className="flex flex-col gap-6">
        {ROOMS.map((r) => (
          <RoomCard key={r.id} room={r} flash={flash} />
        ))}
      </motion.div>
    </Section>
  );
}

export default Rooms
