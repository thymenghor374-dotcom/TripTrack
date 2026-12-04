import React, { useState } from "react";
import { motion } from "framer-motion";
import Section from "./Section";
import {
  REVIEWS,
  REVIEW_FILTERS,
  stagger,
  fadeUp,
  AVATAR_TONES,
} from "../../constants/hotelComponent ";
import { body, heading } from "../../constants/filterComponent";
import { Star, Calendar, BedDouble } from "lucide-react";

const Reviews = () => {
  const [filter, setFilter] = useState("Newest");
  return (
    <Section
      id="reviews"
      eyebrow="Guest reviews"
      title="What guests are saying"
    >
      <div
        className="mb-8 flex flex-wrap items-center gap-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
        style={body}
      >
        <span
          style={heading}
          className="grid h-16 min-w-16 place-items-center rounded-2xl rounded-bl-sm bg-[#0F172A] px-3 text-3xl font-extrabold text-white"
        >
          9.2
        </span>
        <div>
          <p style={heading} className="text-xl font-bold text-[#0F172A]">
            Exceptional
          </p>
          <p className="text-sm text-[#64748B]">
            Based on 2,184 verified reviews
          </p>
        </div>
      </div>
      <div
        role="radiogroup"
        aria-label="Filter reviews"
        className="-mx-6 mb-8 flex gap-2.5 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-wrap lg:px-0"
        style={body}
      >
        {REVIEW_FILTERS.map((f) => {
          const on = filter === f;
          return (
            <motion.button
              key={f}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setFilter(f)}
              whileHover={{
                y: 2,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.96 }}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${on ? "border-[#0F172A] bg-[#0F172A] text-white shadow-lg shadow-slate-900/20" : "border-[#E5E7EB] bg-white text-[#64748B] hover:border-slate-300 hover:shadow-md"}`}
            >
              {f}
            </motion.button>
          );
        })}
      </div>
      <motion.div
        variants={stagger}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {REVIEWS.map((r, i) => (
          <motion.article
            key={r.name}
            variants={fadeUp}
            className="flex flex-col rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            style={body}
          >
            <div className="flex items-center gap-3">
              <span
                style={heading}
                className={`grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br text-sm font-extrabold text-white ${AVATAR_TONES[i % AVATAR_TONES.length]}`}
              >
                {r.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div className="min-w-0 flex-1">
                <p style={heading} className="font-bold text-[#0F172A]">
                  {r.name}
                </p>
                <p className="text-xs text-[#64748B]">{r.country}</p>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-600">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                {r.rating.toFixed(1)}
              </span>
            </div>
            <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[#64748B]">
              &ldquo;{r.text}&rdquo;
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#EEF0F3] pt-4 text-xs text-[#64748B]">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#FF6B35]" />
                {r.date}
              </span>
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5 text-[#FF6B35]" />
                {r.room}
              </span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
};

export default Reviews;
