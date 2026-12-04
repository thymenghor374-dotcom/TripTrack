import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PHOTO, THUMBS } from "../../constants/hotelComponent ";
import { body, heading } from "../../constants/filterComponent";
import { Images } from "lucide-react";
import { GALLERY, GALLERY_TABS } from "../../constants/hotelComponent ";

const Gallery = ({ category, onCategory }) => {
  const [main, ...thumbs] = GALLERY[category].shots;
  return (
    <section
      id="gallery"
      aria-label="Hotel gallery"
      className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-10 lg:px-12"
      style={body}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <h2
          style={heading}
          className="text-2xl font-extrabold tracking-tight text-[#0F172A]"
        >
          Hotel Gallery All Over the World
        </h2>
        <div
          role="tablist"
          aria-label="Gallery category"
          className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY_TABS.map((k) => {
            const on = category === k;
            return (
              <motion.button
                key={k}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => onCategory(k)}
                whileHover={{
                  y: 2,
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.96 }}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${on ? "border-[#0F172A] bg-[#0F172A] text-white shadow-lg shadow-slate-900/20" : "border-[#E5E7EB] bg-white text-[#64748B] hover:border-slate-300 hover:text-[#0F172A]"}`}
              >
                {GALLERY[k].label}
              </motion.button>
            );
          })}
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={category}
          role="tabpanel"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="grid gap-3 sm:grid-cols-2 lg:h-[520px] lg:grid-cols-4 lg:grid-rows-2"
        >
          <figure className="group relative min-h-[280px] overflow-hidden rounded-3xl bg-slate-200 sm:col-span-2 lg:row-span-2">
            <img
              src={main.src}
              alt={main.label}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/55 via-transparent to-transparent" />
            <figcaption className="absolute bottom-5 right-5 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
              {main.label}
            </figcaption>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-xl"
            >
              <Images className="h-4 w-4 text-[#FF6B35]" /> View All Photos
            </motion.button>
          </figure>
          {thumbs.map((t, i) => (
            <figure
              key={t.label}
              className="group relative h-44 overflow-hidden rounded-3xl bg-slate-200 lg:h-auto"
            >
              <img
                src={t.src}
                alt={t.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-4 text-sm font-semibold text-white">
                {t.label}
              </figcaption>
              {i === thumbs.length - 1 && (
                <div className="absolute inset-0 grid place-items-center bg-[#0F172A]/55 backdrop-blur-[2px] transition-colors duration-300 group-hover:bg-[#0F172A]/65">
                  <span
                    style={heading}
                    className="text-2xl font-extrabold text-white"
                  >
                    +56 Photos
                  </span>
                </div>
              )}
            </figure>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
