import React from 'react'
import { headingFont } from '../constants/localeSettingSelector';

const LocaleSection = ({ title, children }) => {
  return (
    <section className="mt-8 first:mt-0">
      <h3 className={`${headingFont} mb-4 text-sm font-bold uppercase tracking-widest text-[#0F172A]`}>
        {title}
      </h3>
      {children}
    </section>
  );
}

export default LocaleSection
