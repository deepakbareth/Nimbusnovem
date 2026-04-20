import React, { useState } from 'react';
import backgroundImage from '../../assets/navbar-bg.jpg'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About us', href: '#about' },
    { name: 'Our property', href: '#property' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    // Wrapper positions the floating pill slightly pushed down from the top
  <div className="fixed top-4 md:top-6 left-0 w-full z-50 px-4 md:px-8 flex justify-center drop-shadow-[0_15px_35px_rgba(0,0,0,0.25)]">
      
      {/* THE FLOATING PILL */}
      <nav className="relative w-full max-w-[1200px] rounded-full overflow-visible shadow-[0_20px_40px_rgba(0,0,0,0.15)]  transition-all duration-300">
        
        {/* PILL BACKGROUND LAYER */}
        <div className="absolute inset-0 rounded-full overflow-hidden -z-20">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
        </div>
        
        {/* FROSTED GLASS OVERLAY (Light mode for high contrast & luxury feel) */}
        <div className="absolute inset-0 -z-10 bg-white/25 backdrop-blur-xl rounded-full" />

        {/* NAVBAR CONTENT */}
        <div className="flex items-center justify-between px-6 md:px-8 py-3 md:py-4">
          
          {/* LOGO */}
          <div className="flex-shrink-0 cursor-pointer z-50">
            <h1 className="text-[#1c4f67] text-xl md:text-2xl font-extrabold tracking-tight">
              Nimbus <span className="font-light italic font-serif">Novem</span>
            </h1>
          </div>

          {/* DESKTOP LINKS (Pill Hover Effect) */}
          <div className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[15px] font-bold text-black hover:text-[#1c4f67] px-4 py-2 rounded-full hover:bg-black/5 transition-all duration-300 uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* RIGHT SIDE: Contact & Toggle */}
          <div className="flex items-center space-x-3 z-50">
            <a 
              href="#contact"
              className="hidden sm:block px-7 py-2.5 bg-[#1c4f67] text-white text-[13px] font-bold uppercase tracking-widest rounded-full hover:bg-[#111111] transition-colors shadow-md active:scale-95"
            >
              Contact us
            </a>

            {/* MOBILE MENU BUTTON (Modern Hamburger) */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-full bg-black/5 text-[#1c4f67] hover:bg-black/10 transition-colors active:scale-95"
            >
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* =========================================
            MOBILE DROPDOWN BUBBLE
            ========================================= */}
        <div className={`
          absolute top-[110%] left-0 w-full lg:hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top
          ${isOpen ? 'opacity-100 scale-y-100 translate-y-0' : 'opacity-0 scale-y-95 -translate-y-4 pointer-events-none'}
        `}>
          {/* Glassmorphism Floating Card */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-[32px] shadow-[0_30px_60px_rgba(0,0,0,0.15)] border border-white/50 p-6 mx-auto w-full flex flex-col space-y-2">
            
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[#222222] text-[16px] font-bold uppercase tracking-widest px-6 py-4 rounded-2xl hover:bg-black/5 transition-colors text-center"
              >
                {link.name}
              </a>
            ))}
            
            <div className="w-full h-[1px] bg-gray-200 my-2" />
            
            <a 
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full py-4 bg-[#1c4f67] text-white text-center text-[15px] uppercase tracking-widest font-bold rounded-2xl shadow-lg active:scale-95 transition-transform"
            >
              Contact us
            </a>

          </div>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;