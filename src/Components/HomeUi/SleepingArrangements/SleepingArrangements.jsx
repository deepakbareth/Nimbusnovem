import React, { useState } from 'react';
import RoomCard from './RoomCard'; // Importing the child component

// REPLACE THESE with your actual 8 image paths from your assets folder
import room1 from '../../../assets/SleepingRooms/s1.png';
import room2 from '../../../assets/SleepingRooms/s2.png';
import room3 from '../../../assets/SleepingRooms/s3.png';
import room4 from '../../../assets/SleepingRooms/s4.png';
import room5 from '../../../assets/SleepingRooms/s5.png';
import room6 from '../../../assets/SleepingRooms/s6.png';
import room7 from '../../../assets/SleepingRooms/s7.png';
import room8 from '../../../assets/SleepingRooms/s8.png';

const SleepingArrangements = () => {
  // State to track which page we are on (1 or 2)
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 2;

  // The complete data for all 8 bedrooms
  const allRooms = [
    { id: 1, image: room1, title: 'Bedroom 1', beds: '1 king bed, 1 single bed' },
    { id: 2, image: room2, title: 'Bedroom 2', beds: '1 queen bed' },
    { id: 3, image: room8, title: 'Bedroom 3', beds: '2 single beds' },
    { id: 4, image: room5, title: 'Bedroom 4', beds: '1 king bed, 1 single bed' },
    // { id: 5, image: room5, title: 'Bedroom 5', beds: '1 double bed, 1 single bed' },
    // { id: 6, image: room6, title: 'Bedroom 6', beds: '1 queen bed' },
    // { id: 7, image: room7, title: 'Bedroom 7', beds: '1 double bed, 1 single bed' },
    // { id: 8, image: room8, title: 'Bedroom 8', beds: '1 double bed, 1 single bed' },
  ];

  // Logic to calculate which 4 rooms to show based on the current page
  const startIndex = (currentPage - 1) * 4;
  const visibleRooms = allRooms.slice(startIndex, startIndex + 4);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(2);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(1);
  };

  return (
    <section className="py-5 px-6 md:px-12 lg:px-20 max-w-[1500px] mx-auto bg-white border-t border-[#ebebeb]">
      
      {/* Keyframe animation for smooth page transitions */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* HEADER SECTION: Title on left, Pagination on right */}
      <div className="flex items-center justify-center mb-8 text-center">
     
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1c4f67] text-center mb-8 tracking-tight">
         Where You'll Sleep
        </h2>

        {/* Pagination Controls - Intentionally Empty */}
        <div className="flex items-center space-x-4">

        </div>
      </div>

      {/* GRID SECTION: Responsive layout for the Child Components */}
      <div className="grid grid-cols-2 sm:grid-cols-2  lg:grid-cols-4 gap-6 lg:gap-8">
        {visibleRooms.map((room) => (
          // Passing the data to the Child Component via props
          <RoomCard 
            key={room.id} 
            image={room.image} 
            title={room.title} 
            beds={room.beds} 
          />
        ))}
      </div>

    </section>
  );
};

export default SleepingArrangements;

//  it should be slide in mobile 