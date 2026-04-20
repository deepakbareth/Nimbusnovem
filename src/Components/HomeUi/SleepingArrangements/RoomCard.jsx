import React from 'react';

const RoomCard = ({ image, title, beds }) => {
  return (
    // Added a custom fade-in animation class so the page turns look smooth
    <div className="flex flex-col items-center group cursor-pointer animate-[fadeIn_0.5s_ease-out]">
      
      {/* Image Container with Nimbusnovem-style rounded corners */}
      <div className="w-full aspect-[4/3] overflow-hidden rounded-[16px] mb-4 shadow-sm border border-gray-100">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
      </div>
      
      {/* Centered Text Container */}
      <div className="w-full text-center px-2">
        <h3 className="text-[18px] font-semibold text-[#222222] tracking-tight">{title}</h3>
        <p className="text-[15px] text-[#717171] font-light mt-1">{beds}</p>
      </div>

    </div>
  );
};

export default RoomCard;