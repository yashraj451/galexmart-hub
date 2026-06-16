import React from 'react';
import { motion } from 'framer-motion';
import { Store, Bike, Wrench } from 'lucide-react';

import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Platforms from './components/Platforms';
import PartnersIntro from './components/PartnersIntro';
import PartnerSection from './components/PartnerSection';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import LegalSection from './components/LegalSection';
import Footer from './components/Footer';

import { sellerContent, deliveryContent, servicesContent, terms, privacy } from './data/content';

export default function App() {
  return (
    <LanguageProvider>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Platforms />
          <PartnersIntro />
          <PartnerSection content={sellerContent} icon={Store} tone="light" />
          <PartnerSection content={deliveryContent} icon={Bike} tone="dark" />
          <PartnerSection content={servicesContent} icon={Wrench} tone="light" />
          <FAQ />
          <Contact />
          <LegalSection
            id="terms"
            titleKey="termsTitle"
            items={terms}
            lastUpdated="June 2026"
          />
          <LegalSection
            id="privacy"
            titleKey="privacyTitle"
            items={privacy}
            lastUpdated="June 2026"
          />
        </main>
        <Footer />
      </motion.div>
    </LanguageProvider>
  );
}
