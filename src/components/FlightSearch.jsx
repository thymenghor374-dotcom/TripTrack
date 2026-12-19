import React,{useState} from 'react'
import TripTypeSelector from './TripTypeSelector';
import BaggageToggles from './BaggageToggles';
import SingleTripFields from './SingleTripFields';
import MultiCityFields from './MultiCityFields';
import { AnimatePresence } from 'framer-motion';

const FlightSearch = (onSearch) => {
  const [trip, setTrip] = useState("return");
  return (
    <div>
      <div className="mb-8 flex flex-col gap-6">
        <TripTypeSelector value={trip} onChange={setTrip} />
        <BaggageToggles />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {trip === "multi-city" ? (
          <MultiCityFields key="multi" />
        ) : (
          <SingleTripFields key="single" oneWay={trip === "one-way"} onSearch={onSearch}/>
        )}
      </AnimatePresence>
    </div>
  );
}

export default FlightSearch
