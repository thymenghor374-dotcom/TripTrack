import React from 'react'
import { BUS_BREADCRUMB,body } from '../../constants/busConstants';
import { Home,ChevronRight } from 'lucide-react';

const BusBreadcrumb = () => {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-6 pt-10 lg:px-12" style={body}>
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[#64748B]">
        {BUS_BREADCRUMB.map((b, i) => {
          const last = i === BUS_BREADCRUMB.length - 1;
          return (
            <li key={b} className="flex items-center gap-2">
              {i === 0 && <Home className="h-4 w-4" />}
              {last ? (
                <span aria-current="page" className="font-semibold text-[#0F172A]">{b}</span>
              ) : (
                <a href="/" className="transition-colors duration-300 hover:text-[#FF6B35]">{b}</a>
              )}
              {!last && <ChevronRight className="h-4 w-4 text-slate-300" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default BusBreadcrumb
