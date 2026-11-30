/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import CustomerStories from './components/CustomerStories';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BuiltByBadge from './components/BuiltByBadge';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#1E2420]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Services />
          <Gallery />
          <WhyChooseUs />
          <CustomerStories />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <BuiltByBadge />
      </div>
    </MotionConfig>
  );
}
