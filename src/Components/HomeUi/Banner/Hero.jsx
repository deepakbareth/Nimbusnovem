
import hero1 from '../../../assets/Banner/b1.png';
import hero2 from '../../../assets/Banner/b2.png';
import hero3 from '../../../assets/Banner/b3.png';
import hero4 from '../../../assets/Banner/b4.png';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';



const Hero = () => {
  const slides = [
    { img: hero1, title: 'Experience luxury redefined', subtitle: 'Nimbus Novem Properties' },
    { img: hero2, title: 'Discover panoramic perfection', subtitle: 'Exclusive Alps Retreat' },
    { img: hero3, title: 'Elevate your standard of living', subtitle: 'Modern Aristocracy' },
    { img: hero4, title: 'Your sanctuary awaits', subtitle: 'Private Villa Collection' },
  ];

  return (
    // CHANGED: h-[75vh] on mobile, lg:h-screen on desktop, with a safe min-height.
    <div className="relative h-[60vh] min-h-[550px] lg:min-h-0 lg:h-screen w-full bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&display=swap');

        .premium-title {
          font-family: grafolita-script, "Dancing Script", cursive;
          font-size: 120px;
          font-weight: 600;
          line-height: 120px;
          color: rgb(28, 79, 103);
        }

        /* Desktop/Tablet scaling */
        @media (max-width: 1024px) {
          .premium-title { font-size: 80px; line-height: 85px; }
        }
        /* Mobile scaling - made slightly smaller to fit the shorter height */
        @media (max-width: 768px) {
          .premium-title { font-size: 50px; line-height: 55px; }
        }
        @media (max-width: 480px) {
          .premium-title { font-size: 42px; line-height: 48px; }
        }

        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.15); }
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(40px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        .animate-kenburns { animation: kenburns 12s ease-in-out infinite alternate; }
        .animate-fadeInUp { animation: fadeInUp 1.2s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        
        .swiper-pagination-bullet {
          background: rgb(28, 79, 103) !important;
          opacity: 0.3;
          width: 8px;
          height: 8px;
          transition: all 0.4s ease;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          height: 30px;
          border-radius: 10px;
        }
      `}</style>

      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        speed={2000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full overflow-hidden">
              <img 
                src={slide.img} 
                className="absolute inset-0 w-full h-full object-cover animate-kenburns"
                alt="Nimbus Novem Luxury"
              />
              
              <div className="absolute inset-0  backdrop-blur-[2px]" />
              
              {/* Added responsive padding so it doesn't hit the mobile navbar */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-20 md:pt-32">
                
                <p className="text-[10px] md:text-sm lg:text-base tracking-[0.3em] lg:tracking-[0.4em] font-bold mb-4 md:mb-6 text-[rgb(28,79,103)]/80 uppercase animate-fadeInUp opacity-0 [animation-delay:400ms]">
                  {slide.subtitle}
                </p>
                
                <h1 className="premium-title max-w-6xl px-2 animate-fadeInUp opacity-0 [animation-delay:700ms]">
                  {slide.title}
                </h1>
                
                <div className="animate-fadeInUp opacity-0 [animation-delay:1000ms]">
                   <button className="mt-8 md:mt-12 px-8 md:px-12 py-3.5 md:py-5 bg-[rgb(28,79,103)] text-white text-sm md:text-base font-bold rounded-full hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-xl md:shadow-2xl">
                     Explore properties
                   </button>
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Hero;