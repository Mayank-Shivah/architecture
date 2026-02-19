import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './style.scss';
import AboutBanner from '../../components/AboutBanner';
import AboutDetails from '../../components/Aboutdetails/about';
import Explore from '../../components/Explore';
import WhatDrives from '../../components/WhatDrives';
import CtaBuildBanner from '../../components/CtaBuildBanner';
export default function About() {
  return (
    <div className="home-page">
      <Header />
      <main>
        <AboutBanner />
        <AboutDetails />
        <Explore />
        <WhatDrives />
        <CtaBuildBanner />
      </main>
      <Footer />
    </div>
  );
}
