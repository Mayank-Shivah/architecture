import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './style.scss';
import PropertyBanner from '../../components/PropertyBanner';
import PropertyListing from '../../components/PropertyListing';
import CtaBuildBanner from '../../components/CtaBuildBanner';

export default function Property() {
  return (
    <div className="home-page">
      <Header />
      <main>
        <PropertyBanner />
      <PropertyListing/>
  
      </main>
      <Footer />
    </div>
  );
}
