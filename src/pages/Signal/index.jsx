import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './style.scss';
import SignalProperty from '../../components/SignalProperty';
export default function Property() {
  return (
    <div className="home-page">
      <Header />
      <main>

  <SignalProperty>
    <h2>Signal Property</h2>
    <p>This is the signal property page.</p>
  </SignalProperty>
      </main>
      <Footer />
    </div>
  );
}
