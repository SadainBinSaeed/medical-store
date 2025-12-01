

import React, { useEffect } from 'react';
import './App.css'
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import 'aos/dist/aos.css';
import AOS from 'aos';
import Navigation from './components/Navigation';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  return (
    <div className="bg-slate-900 min-h-screen">
      <Navigation/>
      <Hero />
      <Services />
      <Products />
      <About />
      <Testimonials />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-slate-950 py-8 border-t border-slate-800">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">© 2024 MediCare Pharmacy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;