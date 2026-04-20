import React from 'react';
import { 
  Sun, 
  CloudSun, 
  Cloud, 
  Mail, 
  Phone, 
  FileText, 
  MessageCircle 
} from 'lucide-react';
import bgimg from '../../../assets/Banner/b1.png';

const ContactBanner = () => {
  return (
    // Responsive padding for the whole section
    <section 
      className="relative bg-cover bg-center py-12 md:py-20"
      style={{ 
        backgroundImage: `url(${bgimg})` 
      }}
    >
      <div className="absolute inset-0 backdrop-blur-[3px] bg-black/40"></div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-8">
        
        {/* Removed grid gap on mobile so we can use horizontal borders cleanly */}
        <div className="grid grid-cols-1 lg:grid-cols-3">
          
          {/* ==========================================
              COLUMN 1: WEATHER
              ========================================== */}
          {/* Mobile: border-b & padding. Desktop: border-r & no border-b */}
          <div className="flex flex-col items-center justify-center pb-10 lg:pb-0 border-b lg:border-b-0 lg:border-r border-white/20 lg:pr-8">
            
            <div className="flex items-center gap-4 md:gap-6 mb-8">
              <div className="text-right">
                <h4 className="text-white font-bold tracking-widest uppercase text-xs md:text-sm leading-tight">
                  Historic<br />Beaufort
                </h4>
              </div>
              <div className="flex items-center gap-3 md:gap-4">
                <CloudSun className="w-12 h-12 md:w-14 md:h-14 text-white drop-shadow-md" strokeWidth={1.5} />
                <div className="flex flex-col">
                  <span className="text-3xl md:text-4xl font-bold text-white">72°F</span>
                  <span className="text-white/80 text-xs md:text-sm font-light">Partly cloudy</span>
                </div>
              </div>
            </div>

            {/* 3-Day Forecast */}
            <div className="flex justify-between items-center w-full max-w-[300px] px-2 md:px-4">
              <div className="flex flex-col items-center gap-1.5 md:gap-2">
                <span className="text-white/90 text-xs md:text-sm font-medium">Mon</span>
                <CloudSun className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={1.5} />
                <div className="flex flex-col items-center text-[11px] md:text-xs">
                  <span className="text-[#eab308] font-bold">75°F</span>
                  <span className="text-white/70">62°F</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1.5 md:gap-2">
                <span className="text-white/90 text-xs md:text-sm font-medium">Tue</span>
                <Sun className="w-5 h-5 md:w-6 md:h-6 text-[#eab308]" strokeWidth={1.5} />
                <div className="flex flex-col items-center text-[11px] md:text-xs">
                  <span className="text-[#eab308] font-bold">78°F</span>
                  <span className="text-white/70">65°F</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1.5 md:gap-2">
                <span className="text-white/90 text-xs md:text-sm font-medium">Wed</span>
                <Cloud className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={1.5} />
                <div className="flex flex-col items-center text-[11px] md:text-xs">
                  <span className="text-[#eab308] font-bold">71°F</span>
                  <span className="text-white/70">60°F</span>
                </div>
              </div>
            </div>

          </div>

          {/* ==========================================
              COLUMN 2: BRAND & SOCIALS
              ========================================== */}
          {/* Mobile: py-10 & border-b. Desktop: py-0 & border-r */}
          <div className="flex flex-col items-center justify-center py-10 lg:py-0 border-b lg:border-b-0 lg:border-r border-white/20 lg:px-8">
            
            <div className="flex flex-col items-center gap-2 mb-5 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg flex items-center justify-center text-[#1c4f67] font-serif italic text-2xl md:text-3xl shadow-lg">
                N
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-[0.2em] text-white uppercase mt-2 text-center">
                Nimbus<span className="font-light">Novem</span>
              </span>
              <span className="text-white/70 tracking-widest uppercase text-[10px] md:text-xs">Beaufort, NC</span>
            </div>

            <div className="w-20 md:w-24 h-[1px] bg-white/30 mb-5 md:mb-6"></div>

            <h5 className="text-white font-bold tracking-[0.15em] uppercase text-xs md:text-sm mb-2 md:mb-4">
              Follow Our Story
            </h5>
          </div>

          {/* ==========================================
              COLUMN 3: CONTACT & BUTTONS
              ========================================== */}
          {/* Mobile: pt-10 to give space from the border above */}
          <div className="flex flex-col items-center lg:items-start justify-center pt-10 lg:pt-0 lg:pl-16">
            
            <ul className="space-y-3 md:space-y-4 mb-8 text-white/90 text-sm md:text-base font-light flex flex-col items-center lg:items-start">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 md:w-5 md:h-5 opacity-80" strokeWidth={1.5} />
                <a href="mailto:hello@nimbusnovem.com" className="hover:text-white transition-colors">
                  hello@nimbusnovem.com
                </a>
              </li>
              <li className="flex items-center gap-3 pt-1 md:pt-2">
                <Phone className="w-4 h-4 md:w-5 md:h-5 opacity-80" strokeWidth={1.5} />
                <a href="tel:+1234567890" className="text-base md:text-lg font-medium hover:text-white transition-colors">
                 +1 (234) 567-555
                </a>
              </li>
            </ul>

            {/* Buttons stretch nicely on mobile but cap at a max-width */}
            <div className="w-full max-w-[300px] lg:max-w-[280px] space-y-3">
              <button className="w-full bg-white text-[#111111] hover:bg-gray-100 py-3.5 md:py-3 px-4 rounded-lg flex items-center justify-center gap-2 text-[13px] md:text-sm font-bold transition-all shadow-lg active:scale-[0.98]">
                <FileText className="w-4 h-4" />
                Guest Registry
              </button>

              <button className="w-full bg-[#25D366] hover:bg-[#20bd5b] text-white py-3.5 md:py-3 px-4 rounded-lg flex items-center justify-center gap-2 text-[13px] md:text-sm font-bold transition-colors shadow-lg active:scale-[0.98]">
                <MessageCircle className="w-4 h-4" />
                Chat with the Host
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactBanner;