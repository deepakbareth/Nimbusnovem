import React, { useState, useEffect } from 'react';
import { 
  Wifi, Car, Tv, WashingMachine, Utensils, Laptop, Waves, Video, 
  Bath, Wind, Droplets, Shirt, Sparkles, Bed, Cloud, Square, Box, 
  Speaker, Book, Gamepad2, Snowflake, Fan, Flame, Bell, 
  Cross, Coffee, Wine, Table, Umbrella, DoorOpen, Building, Sun, 
  TreePine, Armchair, Bike, Anchor, Activity, Briefcase, Key, Grid, 
  X, List, ShieldAlert, CheckCircle2, Ship
} from 'lucide-react';

const Amenities = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isModalOpen]);

  // Top Amenities for the main page view
  const topAmenities = [
    { icon: <Waves strokeWidth={1.5} className="w-6 h-6" />, text: 'Shared beach access' },
    { icon: <Utensils strokeWidth={1.5} className="w-6 h-6" />, text: 'Kitchen' },
    { icon: <Wifi strokeWidth={1.5} className="w-6 h-6" />, text: 'Wifi' },
    { icon: <Laptop strokeWidth={1.5} className="w-6 h-6" />, text: 'Dedicated workspace' },
    { icon: <Car strokeWidth={1.5} className="w-6 h-6" />, text: 'Free driveway parking on premises – 5 spaces' },
    { icon: <Waves strokeWidth={1.5} className="w-6 h-6" />, text: 'Shared outdoor pool' },
    { icon: <Tv strokeWidth={1.5} className="w-6 h-6" />, text: '55-inch HDTV with Roku' },
    { icon: <Video strokeWidth={1.5} className="w-6 h-6" />, text: 'Exterior security cameras on property' },
  ];

  const Zap = ({ className, strokeWidth }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>;


  // Full exact list mapped with individual icons
  const allAmenities = [
    {
      category: "Bathroom",
      items: [
        { name: "Bath", icon: <Bath strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Hairdryer", icon: <Wind strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Outdoor shower", icon: <Droplets strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Hot water", icon: <Flame strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Bedroom and laundry",
      items: [
        { name: "Washing machine", icon: <WashingMachine strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Free dryer – In unit", icon: <Wind strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Essentials", desc: "Towels, bed sheets, soap and toilet paper", icon: <Sparkles strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Hangers", icon: <Shirt strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Bed linen", icon: <Bed strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Extra pillows and blankets", icon: <Cloud strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Iron", icon: <Square strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Clothes drying rack", icon: <List strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Clothes storage", desc: "walk-in wardrobe, wardrobe and chest of drawers", icon: <Box strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Entertainment",
      items: [
        { name: "55-inch HDTV with Roku", icon: <Tv strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Sony Bluetooth sound system", icon: <Speaker strokeWidth={1.5} className="w-6 h-6" /> },
      
        { name: "Books and reading material", icon: <Book strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Family",
      items: [
        { name: "Board games", icon: <Gamepad2 strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Heating and cooling",
      items: [
        { name: "Air conditioning", icon: <Snowflake strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Ceiling fan", icon: <Fan strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Portable fans", icon: <Fan strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Central heating", icon: <Flame strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Home safety",
      items: [
        { name: "Exterior security cameras on property", desc: "We have a front doorbell ring camera, and 2 ring cameras on the driveway side and backyard area for security purposes.", icon: <Video strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Smoke alarm", icon: <Bell strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Carbon monoxide alarm", icon: <ShieldAlert strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Fire extinguisher", icon: <Flame strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "First aid kit", icon: <Cross strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Internet and office",
      items: [
        { name: "Wifi", icon: <Wifi strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Dedicated workspace", desc: "In a common space with laptop stand and printer", icon: <Laptop strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Kitchen and dining",
      items: [
        { name: "Kitchen", desc: "Space where guests can cook their own meals", icon: <Utensils strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Electrolux refrigerator", icon: <Box strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Microwave", icon: <Square strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Cooking basics", desc: "Pots and pans, oil, salt and pepper", icon: <Utensils strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Crockery and cutlery", desc: "Bowls, chopsticks, plates, cups, etc.", icon: <Utensils strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Mini fridge", icon: <Box strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Freezer", icon: <Snowflake strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Dishwasher", icon: <Droplets strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Electric cooker", icon: <Zap strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Single oven", icon: <Square strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Kettle", icon: <Coffee strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Coffee maker", desc: "filter coffee maker, cafetière, Keurig coffee machine", icon: <Coffee strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Wine glasses", icon: <Wine strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Toaster", icon: <Square strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Baking sheet", icon: <Square strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Blender", icon: <Coffee strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Barbecue utensils", desc: "Grill, charcoal, bamboo skewers/iron skewers, etc.", icon: <Utensils strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Dining table", icon: <Table strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Location features",
      items: [
        { name: "Shared beach access", desc: "Guests can enjoy a nearby beach", icon: <Umbrella strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Lake access", desc: "Guests can get to a lake using a path or dock", icon: <Waves strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Private entrance", desc: "Separate street or building entrance", icon: <DoorOpen strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Free resort access", desc: "Guests can use nearby resort facilities", icon: <Building strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Outdoor",
      items: [
        { name: "Private patio or balcony", icon: <Sun strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Private back garden – Not fully fenced", desc: "An open space on the property usually covered in grass", icon: <TreePine strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Outdoor furniture", icon: <Armchair strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Outdoor dining area", icon: <Table strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Private BBQ grill: gas", icon: <Flame strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Beach essentials", desc: "Beach towels, umbrella, beach blanket, snorkelling gear", icon: <Umbrella strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Bikes", icon: <Bike strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Kayak", icon: <Ship strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Boat berth", icon: <Anchor strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Parking and facilities",
      items: [
        { name: "Free driveway parking on premises – 5 spaces", icon: <Car strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Free on-street parking", icon: <Car strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Shared outdoor pool – available seasonally", desc: "Available from Jun to Aug, open from 10:00 am to 9:00 pm", icon: <Waves strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "EV charger – level 2", desc: "220 volts, 12–35 miles per hour", icon: <Zap strokeWidth={1.5} className="w-6 h-6" /> },
        { name: "Shared gym nearby", icon: <Activity strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    },
    {
      category: "Services",
      items: [
        { name: "Luggage drop-off allowed", desc: "For guests' convenience when they are arriving early or departing late", icon: <Briefcase strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Self check-in", icon: <Key strokeWidth={1.5} className="w-6 h-6" /> }, 
        { name: "Keypad", desc: "Check yourself in to the home with a door code", icon: <Grid strokeWidth={1.5} className="w-6 h-6" /> }
      ]
    }
  ];

  // Dummy component for Zap if it was missed in imports above
  
  return (
    <section id="amenities" className="py-10 px-6 md:px-12 lg:px-20 max-w-[1500px] mx-auto bg-white">
      <hr className='text-gray-200 pb-10'/>
      {/* MAIN PAGE VIEW */}
      <div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl text-[#1c4f67] text-center mb-8 tracking-tight">
          Amenities
        </h2>
      

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-5 md:gap-y-15 gap-x-12 mb-10">
          {topAmenities.map((amenity, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="text-[#222222]">
                {amenity.icon}
              </div>
              <span className="text-[19px] text-[#222222] font-normal">{amenity.text}</span>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className='flex justify-center'>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="cursor-pointer px-6 py-3.5 bg-[rgb(28,79,103)] border border-[#222222] text-white text-[15px] font-semibold rounded-lg  transition-colors duration-200 active:scale-95"
        >
          Show all 68 amenities
        </button>
        </div>
      </div>

      {/* ========================================= */}
      {/* FULL AMENITIES MODAL                      */}
      {/* ========================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
          
          {/* Dark Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 animate-[fadeIn_0.3s_ease-out]"
            onClick={() => setIsModalOpen(false)}
          ></div>

          {/* Modal Box */}
          <div className="relative w-full max-w-[780px] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col h-[85vh] animate-[slideUp_0.4s_ease-out]">
            
            {/* Sticky Header with Close Button */}
            <div className="sticky top-0 z-10 bg-white border-b border-[#ebebeb] px-6 py-4 flex items-center">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 -ml-2 hover:bg-[#f7f7f7] rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-[#222222]" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 md:p-8 overflow-y-auto">
              <h3 className="text-[28px] font-bold text-[#222222] mb-8">What this place offers</h3>
              
              <div className="space-y-10">
                {allAmenities.map((cat, index) => (
                  <div key={index}>
                    {/* Category Title */}
                    <h4 className="text-[18px] font-semibold text-[#222222] mb-6">{cat.category}</h4>
                    
                    {/* Items List */}
                    <ul className="space-y-0">
                      {cat.items.map((item, i) => (
                        <li key={i} className="flex items-start space-x-4 border-b border-[#ebebeb] py-6 last:border-0 last:pb-0">
                          <div className="text-[#222222] mt-0.5">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <p className="text-[16px] text-[#222222] font-normal leading-snug">{item.name}</p>
                            {item.desc && (
                              <p className="text-[14px] text-[#717171] font-normal mt-1 leading-snug">{item.desc}</p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(100px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </section>
  );
};

export default Amenities;