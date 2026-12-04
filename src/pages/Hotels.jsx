import React,{useEffect,useState,useRef} from 'react'
import Breadcrumb from '../components/hotelPageComponent/Breadcrumb';
import HotelHero from '../components/hotelPageComponent/HotelHero';
import Gallery from '../components/hotelPageComponent/Gallery';
import Highlights from '../components/hotelPageComponent/Highlights';
import StickySearch from '../components/hotelPageComponent/StickySearch';
import Recommended from '../components/hotelPageComponent/Recommended';
import Rooms from '../components/hotelPageComponent/Rooms';
import Facilities from '../components/hotelPageComponent/Facilities';
import Attractions from '../components/hotelPageComponent/Attractions';
import MapSection from '../components/hotelPageComponent/MapSection';
import Reviews from '../components/hotelPageComponent/Reviews';
import Section from '../components/hotelPageComponent/Section';
import SimilarHotels from '../components/hotelPageComponent/SimilarHotels';
import TravelBundle from '../components/hotelPageComponent/TravelBundle';
import { body } from '../constants/filterComponent';
import Accordion from '../components/hotelPageComponent/Accordion';
import { POLICIES,FAQS } from '../constants/hotelComponent ';
import Hero from '../components/hotelPageComponent/Hero';
import PropertyChips from '../components/hotelPageComponent/PropertyChips';


const Hotels = () => {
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
    <div id="top" className="min-h-screen bg-[#F8FAFC] antialiased" style={{ ...body, scrollBehavior: "smooth" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');`}</style>
      
      <main>
        <Hero/>
        <Breadcrumb />
        <HotelHero chips={<PropertyChips category={category} selected={selected} onGallery={onGallery} onRoom={onRoom} onAmenity={onAmenity} />} />
        <Gallery category={category} onCategory={(k) => { setCategory(k); setSelected(null); }} />
        <Highlights flash={flash} />
        <StickySearch />
        <Recommended flash={flash} />
        <Rooms flash={flash} />
        <Facilities />
        <Attractions />
        <MapSection />
        <Reviews />
        <Section id="policies" eyebrow="Good to know" title="Hotel policies"><Accordion items={POLICIES} /></Section>
        <Section id="faq" eyebrow="FAQ" title="Frequently asked questions"><Accordion items={FAQS} /></Section>
        <SimilarHotels />
        <TravelBundle />
      </main>
    </div>
  );
}

export default Hotels
