import React from 'react'
import { Compass } from 'lucide-react';
import { heading } from '../../constants/filterComponent';

const Logo = () => {
  return (
    <a href="#top" className="flex items-center gap-2" aria-label="Voyara home">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#FF6B35] text-white shadow-lg shadow-orange-500/30"><Compass className="h-5 w-5" /></span>
      <span style={heading} className="text-xl font-extrabold tracking-tight text-white">Voyara</span>
    </a>
  );
}

export default Logo
