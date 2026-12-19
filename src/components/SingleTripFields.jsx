import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Field from "./Field";
import { FIELD_DEFS } from "../constants/homeConstants";
import DatePickerField from "./DatePickerField";
import GuestSelector from "./GuestSelector";
import CabinSelector from "./CabinSelector";
import SearchButton from "./SearchButton";
import { fmtDate } from "../constants/flightDatePicker";

const SingleTripFields = ({ oneWay, onSearch }) => {
  const [depart, setDepart] = useState(null);
  const [ret, setRet] = useState(null);
  const [open, setOpen] = useState(null);
  const openField = oneWay && open === "return" ? null : open;
  const summary = [
    { label: "Departure", value: depart ? fmtDate(depart) : "Select date" },
    ...(oneWay
      ? []
      : [{ label: "Return", value: ret ? fmtDate(ret) : "Select date" }]),
  ];

  const pickDepart = (d) => {
    setDepart(d);
    if (ret && ret < d) setRet(null);
    setOpen(oneWay ? null : "return");
  };
  const pickReturn = (d) => {
    if (depart && d < depart) {
      setDepart(d);
      setRet(null);
      setOpen("return");
    } else {
      setRet(d);
      setOpen(null);
    }
  };

  return (
    <motion.div
      key="single"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div layout className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Field field={FIELD_DEFS.from} />
          <Field field={FIELD_DEFS.to} />
        </div>
        <motion.div
          layout
          className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
            oneWay
              ? "lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]"
              : "lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]"
          }`}
        >
          <DatePickerField
            id="depart"
            label="Departure"
            value={depart}
            open={openField === "depart"}
            onOpenChange={(v) => setOpen(v ? "depart" : null)}
            onSelect={pickDepart}
            rangeStart={depart}
            rangeEnd={oneWay ? null : ret}
            summary={summary}
          />
          <AnimatePresence initial={false} mode="popLayout">
            {!oneWay && (
              <DatePickerField
                key="return"
                id="return"
                label="Return"
                value={ret}
                open={openField === "return"}
                onOpenChange={(v) => setOpen(v ? "return" : null)}
                onSelect={pickReturn}
                rangeStart={depart}
                rangeEnd={ret}
                summary={summary}
              />
            )}
          </AnimatePresence>
          <GuestSelector />
          <CabinSelector />
          <SearchButton
            className={oneWay ? "" : "sm:col-span-2 lg:col-span-1"}
            onClick={onSearch}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default SingleTripFields;
