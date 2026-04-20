import React from 'react';

const LocationText = () => {
  return (
    <div className="flex flex-col h-full justify-center pr-0 lg:pr-6">
      
      {/* Header & Location */}
      <div className="mb-8">
        <h2 className="text-[28px] md:text-[32px] font-bold text-[#222222] tracking-tight mb-2">
          Where you'll be
        </h2>
        <p className="text-[16px] text-[#222222] font-normal mb-1">
          Beaufort, North Carolina, United States
        </p>
        <p className="text-[14px] text-[#717171] font-light">
          Exact location will be provided after booking.
        </p>
      </div>

      {/* Neighbourhood Highlights */}
      <div className="mb-6">
        <h3 className="text-[18px] font-semibold text-[#222222] mb-3">
          Neighbourhood highlights
        </h3>
        <p className="text-[16px] text-[#717171] leading-relaxed font-light mb-4">
          Beaucoast is a planned community with a dock for launching kayaks, fishing & temporary boat mooring, a kayak storage barn, community swimming pool, fitness center, boutique convenient store inside Trader's called Beau-Gro to Go, offering salads, sandwiches & pre-made meals by Beaufort Grocery, a clubhouse with ping pong tables, pickleball courts, picturesque kayak & fishing ponds & an inviting close-knit community of homeowners &...
        </p>
        
        {/* Show More Button */}
        <button className="text-[16px] font-semibold text-[#222222] underline hover:text-black transition-colors flex items-center group">
          Show more
          <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

    </div>
  );
};

export default LocationText;