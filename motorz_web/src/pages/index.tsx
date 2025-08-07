import { NextPage } from 'next';
import GuestLayout from '../layouts/GuestLayout';
import HeroSection from '../components/home/HeroSection';
import FeaturedCategories from '../components/home/FeaturedCategories';
import FeaturedListings from '../components/home/FeaturedListings';
import HowItWorks from '../components/home/HowItWorks';
import Testimonials from '../components/home/Testimonials';

const HomePage: NextPage = () => {
  return (
    <GuestLayout
      title="Motorz - Buy & Sell Cars, Boats, Motorcycles | Kuwait's #1 Automotive Marketplace"
      description="Motorz is Kuwait's largest online marketplace for cars, boats, motorcycles, parts and services. Buy and sell vehicles with ease on our trusted platform."
    >
      <HeroSection />
      <FeaturedCategories />
      <FeaturedListings />
      <HowItWorks />
      <Testimonials />
    </GuestLayout>
  );
};

export default HomePage;