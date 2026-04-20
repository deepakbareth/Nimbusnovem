import React from 'react';

// --- INLINE SVG STAR ICON ---
const StarIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={`${className} text-[#b4a076]`} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

const getAvatarProps = (name) => {
  const colors = [
    'bg-[#d9e5eb] text-[#3c788c]', 
    'bg-[#f3ead9] text-[#b4a076]', 
    'bg-[#e3dbd9] text-[#7d6861]', 
    'bg-[#e1dfdf] text-[#555555]', 
  ];
  const colorIndex = name.length % colors.length;
  const initials = name.substring(0, 2).toUpperCase();
  return { initials, colorClasses: colors[colorIndex] };
};

const ReviewCard = ({ name, location, date, tripType, text, showMore, isTall }) => {
  const { initials, colorClasses } = getAvatarProps(name);

  return (
    // REDUCED: Padding from p-10 to p-7. Added max-w-2xl to keep them from getting too wide.
    <div className={`bg-white p-6 md:p-7 rounded-2xl shadow-sm border transition-all duration-500 hover:shadow-xl hover:-translate-y-1 flex flex-col group ${isTall ? 'h-full' : ''} max-w-2xl mx-auto w-full`}>
      
      {/* Smaller Editorial Quote */}
      <span className="text-5xl text-[#b4a076] opacity-25 font-serif leading-none mb-[-15px]" style={{fontFamily: 'Georgia, serif'}}>"</span>

      {/* BODY TEXT: Slightly smaller font (16px) and tighter leading */}
      <p className="text-[16px] text-[#333333] leading-[1.6] font-normal mb-5 relative z-10">
        {text}
      </p>

      {/* Show More Button */}
      {showMore && (
        <div className="mb-5">
          <button className="text-[14px] font-semibold text-[#1c4f67] underline underline-offset-4 hover:text-black transition-colors">
            Read more
          </button>
        </div>
      )}

      {/* FOOTER: Tightened spacing */}
      <div className="mt-auto border-t border-[#f5f5f5] pt-5 flex items-center justify-between gap-3 flex-wrap">
        
        {/* User Info - Smaller Avatar (w-12) */}
        <div className="flex items-center">
          <div className={`w-11 h-11 rounded-full flex items-center justify-center font-semibold text-[15px] tracking-tight shrink-0 border border-white shadow-sm ${colorClasses}`}>
            {initials}
          </div>
          <div className="ml-3">
            <h3 className="text-[16px] font-semibold text-[#111111] italic tracking-wide" style={{fontFamily: 'Georgia, serif'}}>
              {name}
            </h3>
            <p className="text-[13px] text-[#717171] font-light">
              {location}
            </p>
          </div>
        </div>

        {/* Date & Ratings - Scaled down */}
        <div className="flex flex-col items-end text-right">
          <div className="flex mb-1">
            {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
          </div>
          <p className="text-[13px] text-[#444444] font-medium">
            {date} <span className="text-[#ebebeb] mx-1">|</span> <span className="text-[#717171] font-light">{tripType}</span>
          </p>
        </div>

      </div>
      
    </div>
  );
};

export default ReviewCard;