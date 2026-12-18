import React from 'react'

const Spec = ({ icon: Icon, children, muted }) => {
  return (
    <li className={`flex items-center gap-2 text-sm ${muted ? "text-slate-400 line-through" : "text-[#64748B]"}`}>
      <Icon className={`h-4 w-4 shrink-0 ${muted ? "text-slate-300" : "text-[#FF6B35]"}`} /> {children}
    </li>
  );
}

export default Spec
