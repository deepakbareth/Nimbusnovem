import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FeedbackCard from './FeedbackCard';

const reviewData = [
  {
    id: 1,
    name: 'Kelly',
    location: 'Raleigh, North Carolina',
    date: 'March 2026',
    tripType: 'Group trip',
    text: 'The house was amazing!!! Perfect for our group! We loved Beaufort! Thank you to Steve for being an amazing, proactive and responsive host - the best I’ve ever dealt with.',
    showMore: false,
  },
  {
    id: 2,
    name: 'Emily',
    location: '10 years on Nimbusnovem',
    date: 'September 2025',
    tripType: 'Stayed with kids',
    text: 'We really enjoyed our stay! The house is very well equipped with whatever you may need from a well stocked kitchen, comfortable beds and recreational amenities to enjoy your stay.',
    showMore: true,
  },
  {
    id: 3,
    name: 'Amelia',
    location: '9 years on Nimbusnovem',
    date: 'August 2025',
    tripType: 'Group trip',
    text: 'Steve is highly communicative and a very knowledgeable host! He went through great lengths to ensure that we had an amazing beach stay and felt very welcome in his home!',
    showMore: true,
  },
  {
    id: 4,
    name: 'Patti',
    location: 'West Chester, Pennsylvania',
    date: 'July 2025',
    tripType: 'Stayed with kids',
    text: 'One week stay with our kids and grandkids, 16 in all. Lots of room for all of us. Loved the Large dining room table for family dinners. Beautiful open kitchen with everything needed.',
    showMore: true,
  }
];

const GuestFeedback = () => {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Advanced Auto-slide logic with Pause-on-Hover
  useEffect(() => {
    // Pauses slider when user is reading
    if (isHovered) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviewData.length);
    }, 5000); // 5 seconds gives comfortable reading time
    return () => clearInterval(timer);
  }, [isHovered]);

  // Handle Drag / Swipe gestures
  const handleDragEnd = (event, info) => {
    const threshold = 40; // How far they have to drag to trigger a slide
    if (info.offset.y < -threshold) {
      setIndex((prev) => (prev + 1) % reviewData.length); // Swiped up
    } else if (info.offset.y > threshold) {
      setIndex((prev) => (prev - 1 + reviewData.length) % reviewData.length); // Swiped down
    }
  };

  return (
    // Responsive padding: py-16 on mobile, py-24 on desktop
    <section className="py-10 md:py-24 px-6 md:px-12 lg:px-20 max-w-[1500px] mx-auto bg-white overflow-hidden">

      {/* Main Section Title */}
      <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1c4f67] text-center mb-8 md:mb-12 tracking-tight font-bold">
        Testimonials
      </h2>   
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">
        
        {/* LEFT SIDE: Heading & Button */}
      {/* LEFT SIDE: Heading & Button */}
        <div className="lg:col-span-5 relative z-10 flex flex-col items-center lg:items-start">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-4 py-2 md:px-5 bg-[#f0f4f5] text-[#1c4f67] text-[12px] md:text-[13px] font-bold tracking-[0.2em] uppercase rounded-full mb-6 md:mb-8 inline-block"
          >
            Guest Feedback
          </motion.span>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            // Added text-center for mobile, lg:text-left for desktop
            className="text-center lg:text-left text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#111111] leading-[1.1] md:leading-[1.05] mb-8 md:mb-12 tracking-tighter"
          >
            Hear What Our <br /> 
            <span className="text-[#1c4f67] italic font-light font-serif">Guests Say</span> <br /> 
            About Property
          </motion.h2>
          
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-full sm:w-auto px-8 md:px-10 py-4 bg-[#1c4f67] text-white rounded-xl md:rounded-2xl font-bold text-[15px] md:text-[16px] hover:bg-black transition-all duration-300 shadow-[0_10px_20px_rgba(28,79,103,0.3)] hover:shadow-2xl hover:-translate-y-1 active:scale-95 text-center"
          >
            View All Testimonials
          </motion.button>
        </div>

        {/* RIGHT SIDE: The Interactive Slider Box */}
        {/* Responsive Height: taller on mobile (500px) because text wraps onto more lines, 400px/450px on desktop */}
        <div className="lg:col-span-7 relative h-[350px] md:h-[450px] lg:h-[400px] w-full flex items-center justify-center perspective-[1000px] mt-4 lg:mt-0">
          
          {/* THE NAVY CONTAINER */}
          <div 
            // Adjusted border-radius for mobile, kept your dark blue bg
            className="absolute inset-0 bg-[#1c4f67] rounded-[30px] md:rounded-[40px] shadow-[0_20px_40px_rgba(28,79,103,0.25)] flex items-center justify-center p-4 md:p-6 lg:p-8 overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
          >
            
            {/* The Gradient Fade Mask */}
            <div 
              className="relative w-full h-full flex items-center cursor-grab active:cursor-grabbing"
              style={{ maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -50, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 150, damping: 22 }}
                  // Responsive Padding Right: Less padding on mobile to give text more room
                  className="w-full pr-6 md:pr-10" 
                  drag="y"
                  dragConstraints={{ top: 0, bottom: 0 }} 
                  onDragEnd={handleDragEnd}
                >
                  <FeedbackCard {...reviewData[index]} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress Indicators */}
            {/* Responsive positioning: closer to edge on mobile */}
            <div className="absolute right-3 md:right-6 flex flex-col space-y-2.5 z-20">
              {reviewData.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-1.5 md:w-2 rounded-full bg-white relative overflow-hidden transition-all duration-500 ease-in-out ${i === index ? 'h-10 md:h-12 opacity-100' : 'h-2 opacity-40 cursor-pointer hover:opacity-100'}`}
                  onClick={() => setIndex(i)}
                >
                  {i === index && !isHovered && (
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 bg-white/50 w-full"
                      initial={{ height: "0%" }}
                      animate={{ height: "100%" }}
                      transition={{ duration: 5, ease: "linear" }}
                    />
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default GuestFeedback;