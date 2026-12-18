import React from 'react'
import { heading } from '../../constants/busConstants';
import { companyById } from '../../constants/busConstants';

const CompanyLogo = ({ id }) => {
  const c = companyById(id);
  return (
    <span className="flex items-center gap-2">
      <span style={heading} className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br text-[11px] font-extrabold text-white shadow-md ${c.tone}`}>{c.initials}</span>
      <span className="text-xs font-semibold text-[#64748B]">{c.name}</span>
    </span>
  );
}

export default CompanyLogo
