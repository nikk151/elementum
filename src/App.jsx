import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import SectionTomorrow from './components/SectionTomorrow/SectionTomorrow';
import SectionOffer from './components/SectionOffer/SectionOffer';
import Testimonials from './components/Testimonials/Testimonials';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <SectionTomorrow />
        <SectionOffer />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
