import React from 'react'
import { ChevronRight,Home } from 'lucide-react';
import { body } from '../../constants/filterComponent';
import { BREADCRUMB } from '../../constants/hotelComponent ';
import { Link } from 'react-router-dom';
import { breadcrumbRoutes } from '../../constants/hotelComponent ';

const Breadcrumb = () => {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto max-w-7xl px-6 pt-8 lg:px-12"
      style={body}
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm text-[#64748B]">
        {BREADCRUMB.map((b, i) => {
          const last = i === BREADCRUMB.length - 1;
          const route = breadcrumbRoutes[b];

          return (
            <li key={b} className="flex items-center gap-2">
              {i === 0 && <Home className="h-4 w-4" />}
              {last ? (
                <span
                  aria-current="page"
                  className="font-semibold text-[#0F172A]"
                >
                  {b}
                </span>
              ) : route ? (
                <Link
                  to={route}
                  onClick={() => {
                    if (b === "Hotels") {
                      window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                      });
                    }
                  }}
                  className="transition-colors duration-300 hover:text-[#FF6B35]"
                >
                  {b}
                </Link>
              ) : (
                <span>{b}</span>
              )}

              {!last && <ChevronRight className="h-4 w-4 text-slate-300" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb
