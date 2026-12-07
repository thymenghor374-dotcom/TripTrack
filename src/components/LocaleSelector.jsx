import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Globe, X, Languages, Check, MapPin } from "lucide-react";
import LocaleSection from "./LocaleSection";
import { motion, AnimatePresence } from "framer-motion";
import {
  LOCALE_LANGUAGES,
  LOCALE_REGIONS,
  focusRing,
  LOCALE_CURRENCIES
} from "../constants/localeSettingSelector";
import { headingFont } from "../constants/localeSettingSelector";
import { createPortal } from "react-dom";
import CheckMark from "./CheckMark";

const LocaleSelector = ({ value, onApply }) => {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const dialogRef = useRef(null);

  const lang = LOCALE_LANGUAGES.find((l) => l.code === value.lang);
  const region = LOCALE_REGIONS.find((r) => r.code === value.region);
  const currency = LOCALE_CURRENCIES.find((c) => c.code === value.currency);

  const close = () => {
    setDraft(value);
    setOpen(false);
  };

  const apply = () => {
    onApply(draft);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setDraft(value);
        setOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, value]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setDraft(value);
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Language, region and currency settings"
        className={`inline-flex h-[42px] items-center gap-2 rounded-full border bg-white/10 px-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6B35] hover:bg-white/15 hover:shadow-lg hover:shadow-orange-500/10 ${focusRing} ${
          open ? "border-[#FF6B35]" : "border-white/25"
        }`}
      >
        <Globe className="size-[18px] shrink-0" />
        <span className="flex items-center gap-1.5 whitespace-nowrap">
          <span>{lang?.short}</span>
          <span className="text-white/40">•</span>
          <span aria-hidden="true" className="text-base leading-none">
            <img
              src={region?.flag}
              alt={region?.label}
              className="h-4 w-6 rounded-sm object-cover"
            />
          </span>
          <span className="hidden xl:inline">{region?.label}</span>
          <span className="hidden text-white/40 sm:inline">•</span>
          <span className="hidden sm:inline">
            {currency?.code} {currency?.symbol}
          </span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-white/70" />
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
                {/* Backdrop */}
                <motion.div
                  key="locale-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onClick={close}
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-sm"
                />

                {/* Dialog */}
                <motion.div
                  key="locale-dialog"
                  ref={dialogRef}
                  tabIndex={-1}
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="locale-title"
                  initial={{ opacity: 0, scale: 0.95, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 24 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[30px] bg-white text-[#0F172A] shadow-2xl shadow-slate-900/30 outline-none sm:max-h-[88vh] sm:max-w-[540px] sm:rounded-[30px]"
                >
                  {/* Mobile sheet handle */}
                  <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-slate-200 sm:hidden" />

                  {/* Header */}
                  <div className="relative shrink-0 px-6 pb-5 pt-5 sm:px-8 sm:pb-6 sm:pt-8">
                    <button
                      type="button"
                      onClick={close}
                      aria-label="Close"
                      className={`absolute right-4 top-4 grid size-10 place-items-center rounded-full text-[#64748B] transition-all duration-300 hover:rotate-90 hover:bg-[#F8FAFC] hover:text-[#0F172A] sm:right-6 sm:top-6 ${focusRing}`}
                    >
                      <X className="size-5" />
                    </button>
                    <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-orange-100 text-[#FF6B35]">
                      <Globe className="size-6" />
                    </span>
                    <h2
                      id="locale-title"
                      className={`${headingFont} pr-10 text-2xl font-extrabold leading-tight`}
                    >
                      Language, Region &amp; Currency
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      Choose how TripTrack displays language, prices, and
                      regional content.
                    </p>
                  </div>

                  {/* Scrollable body */}
                  <div className="min-h-0 flex-1 overflow-y-auto border-t border-[#E5E7EB] bg-[#F8FAFC]/60 px-6 py-6 sm:px-8 sm:py-7">
                    {/* Language */}
                    <LocaleSection title="Language">
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {LOCALE_LANGUAGES.map((l) => {
                          const selected = draft.lang === l.code;
                          return (
                            <motion.button
                              key={l.code}
                              type="button"
                              aria-pressed={selected}
                              whileHover={{ scale: 1.02, y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() =>
                                setDraft((d) => ({ ...d, lang: l.code }))
                              }
                              className={`relative flex flex-col items-start rounded-2xl border-2 px-4 py-3.5 text-left transition-colors duration-300 hover:shadow-md ${focusRing} ${
                                selected
                                  ? "border-[#FF6B35] bg-orange-50"
                                  : "border-[#E5E7EB] bg-white hover:border-[#FF6B35]"
                              }`}
                            >
                              <span
                                className={`text-base font-bold ${selected ? "text-[#FF6B35]" : "text-[#0F172A]"}`}
                              >
                                {l.label}
                              </span>
                              <span className="text-xs text-[#64748B]">
                                {l.sub}
                              </span>
                              {selected && (
                                <CheckMark className="absolute right-3 top-3 block size-4 text-[#FF6B35]" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </LocaleSection>

                    {/* Region */}
                    <LocaleSection title="Region">
                      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                        {LOCALE_REGIONS.map((r) => {
                          const selected = draft.region === r.code;
                          return (
                            <motion.button
                              key={r.code}
                              type="button"
                              aria-pressed={selected}
                              whileHover={{ scale: 1.02, y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() =>
                                setDraft((d) => ({ ...d, region: r.code }))
                              }
                              className={`relative flex items-center gap-3 rounded-2xl border-2 px-3.5 py-3 text-left transition-all duration-300 hover:border-[#FF6B35] hover:shadow-lg ${focusRing} ${
                                selected
                                  ? "border-[#FF6B35] bg-orange-50 shadow-lg shadow-orange-500/10"
                                  : "border-[#E5E7EB] bg-white"
                              }`}
                            >

                                <img
                                  src={r.flag}
                                  alt={r.label}
                                  className="h-6 w-8 rounded-sm object-cover"
                                  loading="lazy"
                                />
                              
                              <span className="flex-1 truncate text-sm font-semibold">
                                {r.label}
                              </span>
                              {selected && (
                                <CheckMark className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-[#FF6B35] p-1 text-white shadow-md shadow-orange-500/40" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                    </LocaleSection>

                    {/* Currency */}
                    <LocaleSection title="Currency">
                      <div className="flex flex-wrap gap-2.5">
                        {LOCALE_CURRENCIES.map((c) => {
                          const selected = draft.currency === c.code;
                          return (
                            <motion.button
                              key={c.code}
                              type="button"
                              aria-pressed={selected}
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() =>
                                setDraft((d) => ({ ...d, currency: c.code }))
                              }
                              className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${focusRing} ${
                                selected
                                  ? "border-[#FF6B35] bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30"
                                  : "border-transparent bg-slate-100 text-[#0F172A] hover:border-[#FF6B35]"
                              }`}
                            >
                              {selected && (
                                <CheckMark className="block size-4" />
                              )}
                              {c.code} {c.symbol}
                            </motion.button>
                          );
                        })}
                      </div>
                    </LocaleSection>
                  </div>

                  {/* Footer (always pinned) */}
                  <div className="flex shrink-0 items-center justify-end gap-3 border-t border-[#E5E7EB] bg-white px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8 sm:py-5">
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={close}
                      className={`flex-1 rounded-full border-2 border-[#E5E7EB] bg-white px-7 py-3 text-sm font-semibold text-[#0F172A] transition-all duration-300 hover:border-[#0F172A] sm:flex-none ${focusRing}`}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      onClick={apply}
                      className={`flex-1 rounded-full bg-[#FF6B35] px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all duration-300 hover:bg-orange-500 hover:shadow-[0_0_28px_rgba(255,107,53,0.55)] sm:flex-none ${focusRing}`}
                    >
                      Apply
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};

export default LocaleSelector;
