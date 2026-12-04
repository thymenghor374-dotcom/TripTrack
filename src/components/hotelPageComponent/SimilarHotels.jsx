import React,{useRef} from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import ReserveButton from "./ReserveButton";
import { ChevronLeft,ChevronRight } from "lucide-react";
import { SIMILAR } from "../../constants/hotelComponent ";
import { body,heading } from "../../constants/filterComponent";
import { Star,MapPin } from "lucide-react";

const SimilarHotels = () => {
  const track = useRef(null);
  const scroll = (dir) =>
    track.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  return (
    <Section eyebrow="You might also like" title="Similar hotels">
      <div className="relative">
        <div className="mb-4 flex justify-end gap-2">
          {[
            [-1, ChevronLeft, "Previous"],
            [1, ChevronRight, "Next"],
          ].map(([d, Icon, l]) => (
            <motion.button
              key={l}
              type="button"
              aria-label={l}
              onClick={() => scroll(d)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#E5E7EB] bg-white text-[#0F172A] shadow-sm transition-all duration-300 hover:border-[#0F172A] hover:shadow-md"
            >
              <Icon className="h-5 w-5" />
            </motion.button>
          ))}
        </div>
        <div
          ref={track}
          className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {SIMILAR.map((h) => (
            <article
              key={h.name}
              className="group w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              style={body}
            >
              <div className="relative h-44 overflow-hidden bg-slate-200">
                <img
                  src={h.src}
                  alt={h.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-[#0F172A] backdrop-blur-md">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {h.rating}
                </span>
              </div>
              <div className="p-5">
                <h3 style={heading} className="font-bold text-[#0F172A]">
                  {h.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF6B35]" />
                  {h.loc}
                </p>
                <div className="mt-4 flex items-end justify-between">
                  <p className="text-xs text-[#64748B]">
                    from{" "}
                    <span
                      style={heading}
                      className="text-xl font-extrabold text-[#0F172A]"
                    >
                      {h.price}
                    </span>{" "}
                    / night
                  </p>
                  <ReserveButton className="px-5 py-2.5 text-sm">
                    Reserve
                  </ReserveButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default SimilarHotels;
