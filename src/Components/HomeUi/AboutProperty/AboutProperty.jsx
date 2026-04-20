// Import your 5 property images here
import prop1 from '../../../assets/AboutProp/prop-1.jpg';
import prop2 from '../../../assets/AboutProp/prop-2.jpg';
import prop3 from '../../../assets/AboutProp/prop-3.jpg';
import prop4 from '../../../assets/AboutProp/prop-4.jpg';
import prop5 from '../../../assets/AboutProp/prop-5.jpg';
import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCreative } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-creative';



const About = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const propertyImages = [prop1, prop2, prop3, prop4, prop5];

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isModalOpen]);

    return (
        <section className="relative py-14 md:py-15 px-6 md:px-12 lg:px-20 max-w-[1500px] mx-auto bg-white overflow-hidden">

            <style>{`
        .about-swiper-pagination .swiper-pagination-bullet {
          background: #fff !important;
          opacity: 0.5;
          width: 6px;
          height: 6px;
          transition: all 0.3s ease;
        }
        .about-swiper-pagination .swiper-pagination-bullet-active {
          opacity: 1;
          width: 20px;
          border-radius: 4px;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.3s ease-out forwards; }
        .animate-slide-up { animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

            {/* CHANGED: 12-column grid for precise control */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">

                {/* LEFT COLUMN: Text Content (Takes up 7 columns) */}
                <div className="lg:col-span-7 flex flex-col space-y-10 lg:pr-10">

                    <div className="relative">
                        {/* Subtle decorative glass accent behind the title */}
                        <div className="absolute -top-6 -left-6 w-24 h-24 bg-gray-50 rounded-full blur-xl -z-10"></div>

                        <h4 className="text-[15px] font-bold tracking-[0.25em] uppercase text-gray-400 mb-4">
                            About the Property
                        </h4>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1c4f67] tracking-tight leading-[1.1]">
                            Welcome to <br />
                            <span className=" font-light text-gray-900">Nimbus Novem</span>
                        </h2>
                    </div>

                    <div className="text-gray-600 space-y-6 text-[16px] md:text-[18px] leading-[1.8] font-light">
                        <p>
                            Welcome to Nimbus Novem, latin for Cloud Nine & named for our 1972 sailboat on which we enjoyed many memorable family trips! We're adventure seekers who love the NC coast & historic Beaufort, & this home offers the perfect getaway for all our seaside passions. We're new to Nimbusnovem but have owned vacation rental properties since 2015. Enjoy your next gathering in this spacious, well-appointed, solar home in a coastal, resort style community. Read about us on VRBO where we have all 5 star reviews.   </p>

                    </div>

                    <div className="pt-2 border-t border-gray-100">

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="cursor-pointer px-8 py-3.5 bg-[rgb(28,79,103)] border border-gray-200 text-gray-100 text-sm font-bold rounded-full hover:border-gray-900 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 active:scale-95"
                        >
                            Read More
                        </button>
                    </div>
                </div>

                {/* RIGHT COLUMN: Image Slider (Takes up 5 columns) */}
                <div className="lg:col-span-5 relative group">

                    {/* Decorative Offset Background Frame */}
                    <div className="absolute top-6 -right-6 bottom-6 -left-6 bg-gray-50 rounded-[2.5rem] -z-10 transition-transform duration-500 group-hover:scale-[1.02]"></div>

                    {/* CHANGED: Sleek Portrait Aspect Ratio (3/4) */}
                    <div className="relative w-full h-100 aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl shadow-black/15">
                        <Swiper
                            modules={[Autoplay, Pagination, EffectCreative]}
                            effect={'creative'}
                            creativeEffect={{
                                prev: { shadow: true, translate: ['-20%', 0, -1] },
                                next: { translate: ['100%', 0, 0] },
                            }}
                            speed={1200}
                            autoplay={{ delay: 3000, disableOnInteraction: false }}
                            pagination={{ clickable: true, el: '.about-swiper-pagination' }}
                            loop={true}
                            className="w-full h-full"
                        >
                            {propertyImages.map((img, index) => (
                                <SwiperSlide key={index}>
                                    <img
                                        src={img}
                                        alt={`Property interior ${index}`}
                                        className="w-full h-full object-cover transition-transform duration-[15s] hover:scale-110"
                                    />
                                    {/* Subtle inner shadow for premium depth */}
                                    <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.1)] pointer-events-none"></div>
                                    {/* Gradient to make white pagination dots visible */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
                                </SwiperSlide>
                            ))}

                            <div className="about-swiper-pagination absolute bottom-8 left-0 right-0 z-10 flex justify-center gap-2" />
                        </Swiper>
                    </div>
                </div>

            </div>

            {/* ========================================= */}
            {/* MODAL POPUP COMPONENT                     */}
            {/* ========================================= */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 animate-fade-in">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>

                    <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-slide-up">
                        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-lg font-bold text-gray-900">Property Details</h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors group">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-gray-900 group-hover:rotate-90 transition-transform duration-300">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="p-8 md:p-10 overflow-y-auto">
                            <div className="mb-10">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">The space</h3>
                                <p className="text-gray-600 leading-relaxed font-light">
                                    This 4 bedroom house sleeps 16 comfortably. The 4th bedroom sleeps 4 in a separate studio apartment over the garage with kitchenette, full bath & an outside shower. The master bedroom has its own balcony with rocking chairs, a large walk-in closet & private bathroom with a walk-in shower. A 5th sleeping nook on the large upstairs landing has a double hanging bed & twin trundle. Each bedroom has internet TV. The home's open concept living area & eat-in kitchen has a large kitchen Island & walk-in pantry opposite the bar area in the passthrough to the separate dining room. The living area has a blue tooth stereo system & theater surround sound. French doors off the dining room that seats up to 12 lead to the screened in front porch where you'll love drinking your morning coffee, reading & gathering with family & friends. The outdoor back terrace with dining table, bistro lighting, chairs & rockers is a fun place to grill & hang out. The garage has a ping pong table, bikes, beach chairs and an extra fridge. We also have a level II EV (Electrical Vehicle) charging outlet. </p>
                            </div>

                            <div className="mb-10">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Guest access</h3>
                                <p className="text-gray-600 leading-relaxed font-light">
                                    You have access to our entire property as well as neighborhood amenities. In the garage you'll find 7 adult bikes and 2 child bikes, a ping-pong table, foosball table, large jenga game, fishing gear, 2 pickleball raquets, 4 beach chairs, a shiboomi, a stand-up inflatable paddle board, extra fridge, & a gas grill. In the community Kayak barn, we have 2 kayaks you can use during your stay.
                                </p>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Other things to note</h3>
                                <p className="text-gray-600 leading-relaxed font-light">
                                    Beaufort was recently recognized as the "Best Small Town for Adventure" by USA Today, named the "South's Best Small Town" by Southern Living, "America's Favorite Town" by Travel + Leisure, "Coolest Small Town in America" by Budget Travel, & "Best Yachting Town in America" by Yachting Magazine.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default About;