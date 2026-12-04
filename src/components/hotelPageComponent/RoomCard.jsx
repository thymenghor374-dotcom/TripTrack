import React,{useState} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown,BedDouble,Ruler,Users,Eye,ShieldCheck,Coffee } from "lucide-react";
import Badge from "./Badge";
import ReserveButton from "./ReserveButton";
import { fadeUp,ALL_AMENITIES,AMENITY_ICONS } from "../../constants/hotelComponent ";
import { body,heading } from "../../constants/filterComponent";

const RoomCard = ({ room }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      variants={fadeUp}
      className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:shadow-2xl"
      style={body}
    >
      <div className="grid gap-0 lg:grid-cols-[300px_1fr_270px]">
        {/* left: images */}
        <div className="p-4 pb-0 lg:p-5 lg:pr-0">
          <div className="group overflow-hidden rounded-2xl bg-slate-200">
            <img
              src={room.imgs[0]}
              alt={room.name}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {room.imgs.slice(1).map((s, i) => (
              <div
                key={i}
                className="group overflow-hidden rounded-xl bg-slate-200"
              >
                <img
                  src={s}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
        {/* center: details */}
        <div className="p-6">
          <h3 style={heading} className="text-xl font-extrabold text-[#0F172A]">
            {room.name}
          </h3>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-[#FF6B35]" />
              {room.bed}
            </span>
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4 w-4 text-[#FF6B35]" />
              {room.size}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#FF6B35]" />
              {room.occupancy}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-[#FF6B35]" />
              {room.view}
            </span>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
            {ALL_AMENITIES.map((a) => {
              const Icon = AMENITY_ICONS[a];
              return (
                <li
                  key={a}
                  className="flex items-center gap-2.5 text-sm text-[#64748B]"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#FFF4EC] text-[#FF6B35]">
                    <Icon className="h-4 w-4" />
                  </span>
                  {a}
                </li>
              );
            })}
          </ul>
        </div>
        {/* right: price box */}
        <div className="flex flex-col justify-between gap-5 border-t border-dashed border-[#E5E7EB] bg-[#F8FAFC] p-6 lg:border-l lg:border-t-0">
          <div className="flex flex-wrap gap-2 lg:justify-end">
            <Badge icon={ShieldCheck}>Free Cancellation</Badge>
            <Badge icon={Coffee} tone="bg-sky-50 text-sky-700">
              Breakfast Included
            </Badge>
          </div>
          <div className="lg:text-right">
            <p className="text-sm text-slate-400 line-through">${room.old}</p>
            <p
              style={heading}
              className="text-4xl font-extrabold text-[#0F172A] transition-colors duration-300 hover:text-[#FF6B35]"
            >
              ${room.price}
            </p>
            <p className="text-xs text-[#64748B]">per night · taxes included</p>
            <p className="mt-2 text-xs font-bold text-[#FF6B35]">
              Only {room.left} {room.left === 1 ? "Room" : "Rooms"} Left
            </p>
          </div>
          <ReserveButton className="w-full">Reserve</ReserveButton>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF0F3] px-6 py-4">
        <button
          type="button"
          className="rounded-full border border-[#E5E7EB] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-all duration-300 hover:border-[#0F172A]"
        >
          View Details
        </button>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 text-sm font-semibold text-[#FF6B35] transition-colors duration-300 hover:text-[#F55A24]"
        >
          {open ? "Collapse" : "Expand"}{" "}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 border-t border-[#EEF0F3] bg-[#F8FAFC] p-6 lg:grid-cols-2 lg:p-8">
              <div>
                <h4 style={heading} className="mb-3 font-bold text-[#0F172A]">
                  More images · Bathroom photos
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {room.more.map((s, i) => (
                    <div
                      key={i}
                      className="group overflow-hidden rounded-xl bg-slate-200"
                    >
                      <img
                        src={s}
                        alt=""
                        loading="lazy"
                        className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  ))}
                </div>
                <h4
                  style={heading}
                  className="mb-2 mt-6 font-bold text-[#0F172A]"
                >
                  Room description
                </h4>
                <p className="text-sm leading-relaxed text-[#64748B]">
                  {room.desc}
                </p>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 style={heading} className="mb-3 font-bold text-[#0F172A]">
                    Included services
                  </h4>
                  <ul className="space-y-2">
                    {INCLUDED.map((x) => (
                      <li
                        key={x}
                        className="flex items-center gap-2.5 text-sm text-[#64748B]"
                      >
                        <Check
                          className="h-4 w-4 text-emerald-500"
                          strokeWidth={3}
                        />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 style={heading} className="mb-3 font-bold text-[#0F172A]">
                    Policies
                  </h4>
                  <ul className="space-y-2">
                    {ROOM_POLICIES.map((x) => (
                      <li
                        key={x}
                        className="flex items-center gap-2.5 text-sm text-[#64748B]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};

export default RoomCard;
