import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import HeroBanner from '../../components/HeroBanner';
import DiscoverHome from '../../components/DiscoverHome';
import HouseSlider from '../../components/HouseSlider';
import './style.scss';
import CategorySlider from '../../components/Categoryslider';
import WhyChoose from '../../components/WhyChoose';
import BlogSection from '../../components/BlogSection';
import Explore from '../../components/Explore';
import AdSection from '../../components/AdSection';
import ReviewSlider from '../../components/ReviewSlider';
export default function Home() {
  return (
    <div className="home-page">
      <Header />
      <main>
      <HeroBanner/>
      <DiscoverHome/>
      <HouseSlider/>
      <CategorySlider/>
         <Explore/>
      {/* <WhyChoose/> */}
      <AdSection/>
      <BlogSection/>
      <ReviewSlider/>
      </main>
      <Footer />
    </div>
  );
}
