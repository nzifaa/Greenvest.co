import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIsGreen from './components/WhatIsGreen';
import InvestmentTypes from './components/InvestmentTypes';
import Articles from './components/Articles';  // ← TAMBAH INI
import VideoSection from './components/VideoSection';
import Simulation from './components/Simulation';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <WhatIsGreen />
      <InvestmentTypes />
      <Articles />  {/* ← TAMBAH INI (taruh sebelum Video) */}
      <VideoSection />
      <Simulation />
      <Footer />
    </div>
  );
}

export default App;