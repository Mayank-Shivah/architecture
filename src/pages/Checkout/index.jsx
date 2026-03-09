import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './style.scss';
import Checkout from '../../components/CheckOutCard';
export default function About() {
  return (
    <div className="home-page">
      <Header />
      <main>
     <Checkout/>
      </main>
      <Footer />
    </div>
  );
}
