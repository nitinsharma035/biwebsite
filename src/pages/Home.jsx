import React from 'react';
import HeroSection from '../components/HeroSection';
import About from '../components/About';
import Ourwork from '../components/Ourwork';
import Servicesection from '../components/Servicesection';  
import LogoSlider from "../components/LogoSlider"

export default function Home() {
  return (
    <main> 
      <HeroSection />
      <About />
      <Servicesection />
      <Ourwork />
      <LogoSlider />
    </main>
  );
}