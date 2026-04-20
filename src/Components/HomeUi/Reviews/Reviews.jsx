import React from 'react';
import ReviewCard from './ReviewCard';

// --- INLINE SVG STAR ICON FOR HEADER ---
const BigStarIcon = () => (
  <svg className="w-8 h-8 text-[#b4a076]" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

const Reviews = () => {
  // --- EXACT TEXT FROM SCREENSHOT ---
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

  return (
    <section id="reviews" className="py-8 px-6 md:px-12 lg:px-20 max-w-[1500px] mx-auto bg-[#e6e1e1] border-t border-[#ebebeb]">
      
      <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1c4f67] text-center mb-8 tracking-tight">
        Testimonials
        </h2>

      {/* PERFECTLY ALIGNED GRID LAYOUT */}
      {/* items-stretch ensures that cards in the same row match the height of the tallest card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-3 lg:gap-16 h-50 items-stretch">
        
        {reviewData.map((review) => (
          // Passing isTall={true} forces the card to take up 100% of the grid cell height
          <ReviewCard key={review.id} {...review} isTall={true} />
        ))}

      </div>

      {/* Show all reviews button */}
      <div className="mt-16 text-center">
        <button className="px-8 py-4 border bg-[rgb(28,79,103)] rounded-xl text-[16px] font-semibold text-white cursor-pointer hover:text-white transition-all duration-300 transform hover:shadow-lg active:scale-95">
         Reviews
        </button>
      </div>

    </section>
  );
};

export default Reviews;