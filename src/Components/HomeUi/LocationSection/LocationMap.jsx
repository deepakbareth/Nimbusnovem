import React from 'react';

const LocationMap = () => {
  return (
    // CHANGED: h-[250px] and min-h-[250px] for mobile. Scales up on md and lg screens.
    <div className="w-full h-[250px] min-h-[250px] md:h-[400px] md:min-h-[400px] lg:h-full lg:min-h-0 rounded-[24px] overflow-hidden shadow-lg border border-[#ebebeb] relative">
      
      {/* Live Google Map centered on Beaufort, NC */}
      <iframe
        title="Property Location in Beaufort"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d104526.96969567993!2d-76.74100912196652!3d34.71761406734796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89a8cf616f74a005%3A0xcda9a1494957e875!2sBeaufort%2C%20NC%2028516%2C%20USA!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 w-full h-full grayscale-[20%] contrast-[1.1] opacity-90 hover:grayscale-0 transition-all duration-700"
      ></iframe>
      
      {/* Subtle overlay to make it look embedded and premium */}
      <div className="absolute inset-0 pointer-events-none rounded-[24px] shadow-[inset_0_0_20px_rgba(0,0,0,0.05)]"></div>
    </div>
  );
};

export default LocationMap;