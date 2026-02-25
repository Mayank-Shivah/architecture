import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './style.scss';
import SignalProperty from '../../components/SignalProperty';

export default function Signal() {
  return (
    <div className="home-page">
      <Header />
      <main>
        <SignalProperty />
      </main>
      <Footer />
    </div>
  );
}
