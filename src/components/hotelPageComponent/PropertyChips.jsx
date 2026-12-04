import React from 'react'
import PropertyChip from './PropertyChip';
import { CHIPS } from '../../constants/hotelComponent ';

const PropertyChips = ({ category, selected, onGallery, onRoom, onAmenity }) => {
  const handle = (c) => () => (c.kind === "gallery" ? onGallery(c.target) : c.kind === "room" ? onRoom(c.target, c.id) : onAmenity(c.target, c.id));
  return (
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#64748B]">
        Explore this hotel <span className="font-medium normal-case tracking-normal text-[#94A3B8]">· tap a chip to jump to photos, rooms or amenities</span>
      </p>
      <div role="group" aria-label="Property features" className="-mx-6 flex gap-2.5 overflow-x-auto px-6 pb-3 pt-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
        {CHIPS.map((c) => (
          <PropertyChip
            key={c.id}
            chip={c}
            selected={c.kind === "gallery" ? category === c.target : c.kind === "info" ? false : selected === c.id}
            onClick={handle(c)}
          />
        ))}
      </div>
    </div>
  );
}

export default PropertyChips
