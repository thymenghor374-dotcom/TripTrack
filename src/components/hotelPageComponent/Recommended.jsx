import React from "react";
import ReserveButton from "./ReserveButton";
import Badge from "./Badge";
import { Star,BedDouble,Coffee,ShieldCheck,Plane,ArrowRight } from "lucide-react";
import { ROOMS } from "../../constants/hotelComponent ";
import Section from "./Section";
import { body,heading } from "../../constants/filterComponent";

const Recommended = () => {
  const r = ROOMS[0];
  return (
    <Section id="rooms" eyebrow="Our pick" title="Recommended room">
      <div
        className="relative overflow-hidden rounded-3xl border-2 border-[#FF6B35] bg-white shadow-2xl shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-orange-500/20"
        style={body}
      >
        <div
          className="flex items-center gap-2 bg-gradient-to-r from-[#FF6B35] to-orange-400 px-6 py-3 text-sm font-extrabold text-white"
          style={heading}
        >
          <Star className="h-4 w-4 fill-white" /> Recommended Room
        </div>
        <div className="grid lg:grid-cols-[1.1fr_1fr_300px]">
          <div className="group relative min-h-[260px] overflow-hidden bg-slate-200">
            <img
              src={r.imgs[0]}
              alt={r.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-6 lg:p-8">
            <h3
              style={heading}
              className="text-2xl font-extrabold text-[#0F172A]"
            >
              {r.name}
            </h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#64748B]">
              <BedDouble className="h-4 w-4 text-[#FF6B35]" /> King Bed
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge icon={Coffee}>Free Breakfast</Badge>
              <Badge icon={ShieldCheck}>Free Cancellation</Badge>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <span
                style={heading}
                className="grid h-10 min-w-10 place-items-center rounded-xl rounded-bl-sm bg-[#0F172A] px-2 font-extrabold text-white"
              >
                9.4
              </span>
              <span className="text-sm text-[#64748B]">
                <strong className="block text-[#0F172A]">Guest rating</strong>
                Based on 640 reviews
              </span>
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#FFF4EC] p-4">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#FF6B35] text-white">
                <Plane className="h-5 w-5" />
              </span>
              <p className="text-sm font-semibold text-[#0F172A]">
                Save 15% with Flight
                <span className="block text-xs font-medium text-[#64748B]">
                  Bundle discount applied at checkout
                </span>
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-5 border-t border-dashed border-[#E5E7EB] bg-[#F8FAFC] p-6 lg:border-l lg:border-t-0 lg:p-8">
            <div className="lg:text-right">
              <p className="text-sm text-slate-400 line-through">${r.old}</p>
              <p
                style={heading}
                className="text-4xl font-extrabold text-[#0F172A]"
              >
                ${r.price}
              </p>
              <p className="text-xs text-[#64748B]">
                per night · taxes included
              </p>
            </div>
            <ReserveButton className="w-full text-lg">
              Reserve <ArrowRight className="h-5 w-5" />
            </ReserveButton>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Recommended;
