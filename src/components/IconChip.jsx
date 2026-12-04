import React from 'react'

const IconChip = ({ icon: Icon }) => {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-50 text-[#FF6B35]">
      <Icon className="h-5 w-5" />
    </span>
  );
}

export default IconChip
