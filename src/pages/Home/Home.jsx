import React from 'react';
import Navbar from '../../Components/Layout/Navbar';
import Hero from '../../Components/HomeUi/Banner/Hero';
import AboutProperty from '../../Components/HomeUi/AboutProperty/AboutProperty';
import Amenities from '../../Components/HomeUi/Amenities/Amenities';
import SleepingArrangements from '../../Components/HomeUi/SleepingArrangements/SleepingArrangements';
import LocationSection from '../../Components/HomeUi/LocationSection/LocationSection';
import ThingsToKnow from '../../Components/HomeUi/ThingsToKnow/ThingsToKnow';
import Footer from '../../Components/Layout/Footer';
import Reviews from '../../Components/HomeUi/Reviews/Reviews';
import GuestFeedback from '../../Components/HomeUi/GuestFeedback/GuestFeedback';
import ContactBanner from '../../Components/HomeUi/ContactBanner/ContactBanner';

const Home = () => {
    return (
        <div >
            <Navbar />
            <Hero />
            <AboutProperty />
            <SleepingArrangements />
            <Amenities />
            {/* <LocationSection /> */}
            {/* <ThingsToKnow /> */}
            {/* <Reviews /> */}
            <GuestFeedback />

        <ContactBanner />
            <Footer />
        </div>
    );
};

export default Home;