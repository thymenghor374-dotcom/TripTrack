import React from 'react'

const PhoneMock = () => {
  return (
    <div className="relative mx-auto h-[300px] w-[160px] shrink-0 rotate-6 rounded-[2rem] border-[6px] border-slate-800 bg-white shadow-2xl sm:h-[340px] sm:w-[180px]" aria-hidden="true">
      <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-slate-800" />
      <div className="space-y-2.5 p-3">
        <div className="h-3 w-20 rounded-full bg-[#0F172A]" />
        <div className="rounded-xl bg-[#FFF4EC] p-2.5">
          <div className="h-2 w-16 rounded-full bg-[#FF6B35]/60" />
          <div className="mt-2 h-8 rounded-lg bg-[#FF6B35]" />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] p-2">
            <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600" />
            <span className="flex-1 space-y-1"><span className="block h-2 w-full rounded-full bg-slate-200" /><span className="block h-2 w-2/3 rounded-full bg-slate-100" /></span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PhoneMock
