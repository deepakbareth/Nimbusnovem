import React from 'react';
import LocationText from './LocationText';
import LocationMap from './LocationMap';

const LocationSection = () => {
  return (
    <section id="location" className="py-14 px-6 md:px-12 lg:px-20 max-w-[1500px] mx-auto bg-white border-t border-[#ebebeb]">
      
      {/* 12-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        
        {/* LEFT CHILD: Takes up 5 columns. Naturally appears ON TOP on mobile. */}
        <div className="lg:col-span-5">
          <LocationText />
        </div>

        {/* RIGHT CHILD: Takes up 7 columns. Naturally appears ON BOTTOM on mobile. */}
        <div className="lg:col-span-7 ">
          <LocationMap />
        </div>

      </div>

    </section>
  );
};

export default LocationSection;