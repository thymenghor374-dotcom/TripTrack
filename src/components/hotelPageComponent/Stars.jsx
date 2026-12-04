import React from 'react'
import { Star } from 'lucide-react';

const Stars = ({ n = 5, className = "h-4 w-4" }) => {
  return (
    <span className="inline-flex" aria-label={`${n} star hotel`}>
      {Array.from({ length: n }, (_, i) => <Star key={i} className={`${className} fill-amber-400 text-amber-400`} />)}
    </span>
  );
}

export default Stars
