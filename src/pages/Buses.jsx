import React,{useState,useRef,useEffect} from 'react'
import Hero from '../components/busPageComponent/Hero';
import { body } from '../constants/homeConstants';
import BusSearchCard from '../components/busPageComponent/BusSearchCard';
import BusBreadcrumb from '../components/busPageComponent/BusBreadcrumb';
import WhyChooseBus from '../components/busPageComponent/WhyChooseBus';
import QuickNavigation from '../components/busPageComponent/QuickNavigation';
import PopularBusDestinations from '../components/busPageComponent/PopularBusDestinations';
import BusDeals from '../components/busPageComponent/BusDeals';
import PartnerCompanies from '../components/busPageComponent/PartnerCompanies';
import HireWithConfidence from '../components/busPageComponent/HireWithConfidence';
import BusFastFacts from '../components/busPageComponent/BusFastFacts';
import BestDealGuide from '../components/busPageComponent/BestDealGuide';
import BusFAQs from '../components/busPageComponent/BusFAQs';
import TripPlannerCTA from '../components/busPageComponent/TripPlannerCTA';
import RoadTripPlanning from '../components/busPageComponent/RoadTripPlanning';

const Buses = () => {
    const [category, setCategory] = useState("all");
    const [selected, setSelected] = useState(null);
    const [flash, setFlash] = useState(null);
    const timers = useRef([]);
  
    useEffect(() => () => timers.current.forEach(clearTimeout), []);
  
    const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    /* start the pulse once the smooth scroll has (mostly) arrived, keep it for ~1s */
    const pulse = (data) => {
      timers.current.forEach(clearTimeout);
      const t1 = setTimeout(() => setFlash({ ...data, id: Date.now() }), 450);
      const t2 = setTimeout(() => setFlash(null), 1750);
      timers.current = [t1, t2];
    };
  
    const onGallery = (cat) => { setCategory(cat); setSelected(null); scrollTo("gallery"); };
    const onRoom = (feature, chipId) => { setSelected(chipId); pulse({ type: "room", feature }); scrollTo("room-availability"); };
    const onAmenity = (label, chipId) => { setSelected(chipId); pulse({ type: "amenity", label }); scrollTo("amenities"); };
  return (
    <div
      id="top"
      className="min-h-screen bg-[#F8FAFC] antialiased"
      style={{ ...body, scrollBehavior: "smooth" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');`}</style>
      <main>
        <Hero/>
        <BusSearchCard/>
        <BusBreadcrumb/>
        <WhyChooseBus/>
        <QuickNavigation/>
        <PopularBusDestinations/>
        <BusDeals/>  
        <PartnerCompanies/>
        <HireWithConfidence/>
        <BusFastFacts/>
        <BestDealGuide/>
        <BusFAQs/>
        <TripPlannerCTA/>
        <RoadTripPlanning/>
      </main>
    </div>
  );
}

export default Buses
