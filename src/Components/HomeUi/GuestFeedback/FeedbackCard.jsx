import React from 'react';

const FeedbackCard = ({ name, location, date, tripType, text, showMore }) => {
  return (
    // Responsive padding and border-radius
    <div className="bg-white/95 backdrop-blur-md p-6 sm:p-8 md:p-12 rounded-[30px] md:rounded-[40px] shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-white relative overflow-hidden group w-full">
      
      {/* Editorial Background Watermark - Scaled down on mobile */}
      <svg className="absolute top-4 right-4 md:right-8 w-24 h-24 md:w-32 md:h-32 text-[#d1b06b] opacity-10 transform rotate-6 pointer-events-none transition-transform duration-700 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM14.017 13V10C14.017 8.89543 14.9124 8 16.017 8H19.017C20.1216 8 21.017 8.89543 21.017 10V13C21.017 14.1046 20.1216 15 19.017 15H16.017C14.9124 15 14.017 14.1046 14.017 13ZM3 21L3 18C3 16.8954 3.89543 16 5 16H8C9.10457 16 10 16.8954 10 18V21C10 22.1046 9.10457 23 8 23H5C3.89543 23 3 22.1046 3 21ZM3 13V10C3 8.89543 3.89543 8 5 8H8C9.10457 8 10 8.89543 10 10V13C10 14.1046 9.10457 15 8 15H5C3.89543 15 3 14.1046 3 13Z" />
      </svg>

      {/* Top Row: User Info & Grid Icon */}
      <div className="flex justify-between items-start mb-6 md:mb-8 relative z-10">
        
        <div className="flex items-center space-x-3 md:space-x-4">
          {/* User Avatar - Slightly smaller on mobile */}
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#f8f8f8] flex items-center justify-center border border-[#eeeeee] shadow-inner shrink-0">
            <svg className="w-6 h-6 md:w-7 md:h-7 text-[#aaaaaa]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          
          {/* Name & Location - Scaled text */}
          <div className="flex flex-col">
            <span className="text-[17px] md:text-[19px] font-bold text-[#111111] tracking-tight leading-tight">
              {name}
            </span>
            <span className="text-[12px] md:text-[14px] text-[#717171] font-light mt-0.5">
              {location}
            </span>
          </div>
        </div>
        
        {/* 4-Dot Grid Icon */}
        <div className="grid grid-cols-2 gap-1 md:gap-1.5 text-[#111111] opacity-80 pt-1 md:pt-2 shrink-0">
           <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-current rounded-[2px] md:rounded-[3px]"></div>
           <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-current rounded-[2px] md:rounded-[3px]"></div>
           <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-current rounded-[2px] md:rounded-[3px]"></div>
           <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-current rounded-[2px] md:rounded-[3px]"></div>
        </div>

      </div>

      {/* Content Area */}
      <div className="relative z-10">
        
        {/* Metadata Kicker - Smaller text and spacing on mobile */}
        <div className="flex items-center space-x-1.5 md:space-x-2 text-[10px] md:text-[12px] font-bold text-[#1c4f67] tracking-[0.1em] uppercase mb-3 md:mb-4 flex-wrap">
          <span>{date}</span>
          <span className="text-[#d1b06b] text-[14px] md:text-[16px] leading-none mx-1 md:mx-0">•</span>
          <span>{tripType}</span>
        </div>

        {/* Main Review Text - Tighter line height and slightly smaller font on mobile */}
        <p className="text-[15px] md:text-[17px] text-[#555555] leading-[1.6] md:leading-[1.8] font-medium italic mb-4 md:mb-5">
          "{text}"
        </p>

        {/* Conditional "Read More" Button */}
        {showMore && (
          <button className="text-[14px] md:text-[15px] font-bold text-[#111111] underline underline-offset-4 decoration-2 decoration-[#d1b06b]/40 hover:decoration-[#d1b06b] transition-all duration-300">
            Read more
          </button>
        )}

      </div>
    </div>
  );
};

export default FeedbackCard;