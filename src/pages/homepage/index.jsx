import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import SearchSection from './components/SearchSection';
import TrendingMovies from './components/TrendingMovies';
import TheaterShowcase from './components/TheaterShowcase';
import PersonalizedRecommendations from './components/PersonalizedRecommendations';
import QuickBooking from './components/QuickBooking';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section with Cinematic Background */}
        <HeroSection />
        
        {/* Smart Search Interface */}
        <SearchSection />
        
        {/* Trending Movies Carousel */}
        <TrendingMovies />
        
        {/* Theater Showcase */}
        <TheaterShowcase />
        
        {/* Personalized Recommendations */}
        <PersonalizedRecommendations />
        
        {/* Quick Booking Widget */}
        <QuickBooking />
        
        {/* Social Proof & Reviews */}
        <SocialProof />
      </main>
      
      <Footer />
    </div>
  );
};

export default Homepage;