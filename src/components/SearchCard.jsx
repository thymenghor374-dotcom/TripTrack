import React,{useState} from 'react'
import { body,TABS } from '../constants/homeConstants';
import StickySearch from './hotelPageComponent/StickySearch';
import FlightSearch from './FlightSearch';
import BusSearchCard from './busPageComponent/BusSearchCard';


const SearchCard = (onSearch, floating = false) => {
  const [active, setActive] = useState("Flights");
  
   return (
    <div
      className={floating
        ? "relative z-10 mx-auto -mt-36 max-w-7xl px-6 lg:px-12" :
          "relative z-20 mx-auto max-w-7xl px-6 lg:px-12"
      }
      style={body}
    >
      <div className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-2xl backdrop-blur-xl lg:p-8">

        {/* TABS */}
        <div
          role="tablist"
          aria-label="Booking type"
          className="mb-8 flex flex-wrap gap-2"
        >
          {TABS.map(({ label, icon: Icon }) => {
            const on = active === label;

            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(label)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  on
                    ? "bg-[#0F172A] text-white shadow-lg"
                    : "text-[#64748B] hover:bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>

        {/* SEARCH CONTENT */}
        <div>
          {active === "Flights" && (
            <FlightSearch onSearch={onSearch}/>
          )}

          {active === "Hotels" && (
            <StickySearch />
          )}

          {active === "Bus" && (
            <BusSearchCard embedded/>
          )}

          {active === "Activities" && (
            <ActivitySearch />
          )}
        </div>

      </div>
    </div>
  );
}

export default SearchCard
