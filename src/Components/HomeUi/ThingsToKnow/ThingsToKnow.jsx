import React from 'react';
import { CalendarX2, Key, Shield } from 'lucide-react';

const ThingsToKnow = () => {
  return (
    <section className="py-14 px-6 md:px-12 lg:px-20 max-w-[1500px] mx-auto bg-white border-t border-[#ebebeb]">
      
      {/* Section Header */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1c4f67] text-center mb-10 tracking-tight">
        Things to know
      </h2>

      {/* 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-20">
        
        {/* COLUMN 1: Cancellation Policy */}
        {/* Added: items-start md:items-center md:text-center */}
        <div className="flex flex-col w-full items-start md:items-center md:text-center">
          <CalendarX2 className="w-8 h-8 text-[#222222] mb-4" strokeWidth={1.5} />
          <h3 className="text-[16px] font-semibold text-[#222222] mb-3">
            Cancellation policy
          </h3>
          <p className="text-[16px] text-[#717171] font-normal leading-relaxed mb-4">
            Add your trip dates to get the cancellation details for this stay.
          </p>
          <div className="mt-auto pt-2">
            <button className="text-[16px] font-semibold text-[#222222] underline underline-offset-2 hover:text-black transition-colors">
              Add dates
            </button>
          </div>
        </div>

        {/* COLUMN 2: House Rules */}
        <div className="flex flex-col w-full items-start md:items-center md:text-center border-t border-[#ebebeb] pt-8 md:border-none md:pt-0">
          <Key className="w-8 h-8 text-[#222222] mb-4" strokeWidth={1.5} />
          <h3 className="text-[16px] font-semibold text-[#222222] mb-3">
            House rules
          </h3>
          <div className="flex flex-col space-y-2 text-[16px] text-[#717171] font-normal mb-4">
            <p>Check-in after 4:00 pm</p>
            <p>Checkout before 11:00 am</p>
            <p>No pets</p>
          </div>
          <div className="mt-auto pt-2">
            <button className="text-[16px] font-semibold text-[#222222] underline underline-offset-2 hover:text-black transition-colors">
              Learn more
            </button>
          </div>
        </div>

        {/* COLUMN 3: Safety & Property */}
        <div className="flex flex-col w-full items-start md:items-center md:text-center border-t border-[#ebebeb] pt-8 md:border-none md:pt-0">
          <Shield className="w-8 h-8 text-[#222222] mb-4" strokeWidth={1.5} />
          <h3 className="text-[16px] font-semibold text-[#222222] mb-3">
            Safety & property
          </h3>
          <div className="flex flex-col space-y-2 text-[16px] text-[#717171] font-normal mb-4">
            <p>Exterior security cameras on property</p>
            <p>Nearby lake, river, other body of water</p>
            <p>Carbon monoxide alarm</p>
          </div>
          <div className="mt-auto pt-2">
            <button className="text-[16px] font-semibold text-[#222222] underline underline-offset-2 hover:text-black transition-colors flex items-center justify-center group">
              Learn more
              <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ThingsToKnow;