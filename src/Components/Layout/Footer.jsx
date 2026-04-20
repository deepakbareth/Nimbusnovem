import React from 'react';

// --- INLINE SVG ICONS ---
const MapPinIcon = () => (
  <svg className="w-5 h-5 mr-3 text-[#666666] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="w-5 h-5 mr-3 text-[#666666] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-5 h-5 mr-3 text-[#666666] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const Footer = () => {
  // --- EXACT TEXT ---
  const exploreLinks = [
    'Home', 
    'About Us', 
    'Our Property', 
    'Gallery', 
    'Reviews'
  ];

  const policyLinks = [
    'Terms & Conditions', 
    'Privacy Policy', 
    'House Rules', 
    'Cancellation Policy', 
    'FAQ'
  ];

  return (
    <footer className="bg-[#f4efe4] pt-10 pb-10 mt-10">
      <div className="max-w-[1300px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* CHANGED: Base grid is 2 columns on mobile, 4 columns on desktop. Added gap-x-6 for tight mobile spacing. */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 lg:gap-10 mb-3">
          
          {/* Column 1: Modern Contact Form */}
          {/* Spans 2 columns on mobile (full width), 1 column on desktop */}
          <div className="col-span-2 lg:col-span-1 flex flex-col w-full lg:max-w-[300px]">
            <h3 className="text-[20px] text-[#111111] font-semibold mb-6 tracking-wide">
              Send a Message
            </h3>
            <form className="flex flex-col space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="text" 
                placeholder="Name" 
                required
                className="w-full px-4 py-3 bg-white border border-[#e2decb] rounded-xl text-[18px] text-[#222222] placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#222222] focus:border-transparent transition-all duration-300 shadow-sm hover:border-[#cccccc]"
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                required
                className="w-full px-4 py-3 bg-white border border-[#e2decb] rounded-xl text-[18px] text-[#222222] placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#222222] focus:border-transparent transition-all duration-300 shadow-sm hover:border-[#cccccc]"
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                required
                className="w-full px-4 py-3 bg-white border border-[#e2decb] rounded-xl text-[18px] text-[#222222] placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-[#222222] focus:border-transparent transition-all duration-300 shadow-sm hover:border-[#cccccc]"
              />
              <button 
                type="submit" 
                className="w-full mt-2 px-4 py-3 bg-[#111111] text-white font-medium rounded-xl hover:bg-black hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Column 2: Quick Links */}
          {/* Spans 1 column on mobile (left half), 1 column on desktop */}
          <div className="col-span-1 flex flex-col lg:pl-8">
            <h3 className="text-[20px] text-[#111111] font-semibold mb-6 tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-4">
              {exploreLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="inline-block text-[18px] text-[#666666] font-medium hover:text-[#111111] hover:translate-x-1 transform transition-all duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Policies */}
          {/* Spans 1 column on mobile (right half), 1 column on desktop */}
          <div className="col-span-1 flex flex-col lg:pl-4">
            <h3 className="text-[20px] text-[#111111] font-semibold mb-6 tracking-wide">
              Policies
            </h3>
            <ul className="space-y-4">
              {policyLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="inline-block text-[18px] text-[#666666] font-medium hover:text-[#111111] hover:translate-x-1 transform transition-all duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          {/* Spans 2 columns on mobile (full width), 1 column on desktop */}
          <div className="col-span-2 lg:col-span-1 flex flex-col">
            <h3 className="text-[20px] text-[#111111] font-semibold mb-6 tracking-wide">
              Get in Touch
            </h3>
            <ul className="space-y-5">
              <li className="flex items-start group">
                <MapPinIcon />
                <span className="text-[18px] text-[#666666] font-medium leading-relaxed group-hover:text-[#111111] transition-colors duration-300">
                 Beaufort, North Carolina, United States
                </span>
              </li>
              <li className="flex items-center group">
                <PhoneIcon />
                <a href="tel:+1234567890" className="text-[18px] text-[#666666] font-medium group-hover:text-[#111111] transition-colors duration-300">
                  +1 (234) 567-555
                </a>
              </li>
              <li className="flex items-center group">
                <MailIcon />
                <a href="mailto:stay@nimbusnovem.com" className="text-[18px] text-[#666666] font-medium group-hover:text-[#111111] transition-colors duration-300">
                  stay@nimbusnovem.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR: Copyright & Credits */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-[#dfdccf] pt-4 text-[14px] text-[#888888] font-medium mt-8">
          
          <p className="mb-4 md:mb-0 text-center md:text-left">
           Copyright © 2025 Nimbus Novem - All Rights Reserved.
          </p>
          
          <p>
            Powered by <a href="https://premiumbusinesswebsites.com/" className="text-[#0056b3] hover:text-[#004494] transition-colors font-semibold">premiumbusinesswebsites.com</a>
          </p>
          
        </div>

      </div>
    </footer>
  );
};

export default Footer;