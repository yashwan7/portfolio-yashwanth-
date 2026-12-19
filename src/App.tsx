import React, { useState } from 'react';
import { CatCursor } from './components/CatCursor';
import { SakuraAmbient } from './components/SakuraAmbient';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Achievements } from './components/Achievements';
import { ResumeModal } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [sakuraEnabled, setSakuraEnabled] = useState(true);

  return (
    <div className="min-h-screen bg-cutting-mat text-slate-100 relative selection:bg-emerald-500/25 selection:text-white font-sans">
      
      {/* Ambient Petals */}
      <SakuraAmbient enabled={sakuraEnabled} />

      {/* Cute Interactive Cat Cursor */}
      <CatCursor />

      {/* Floating Frosted-Glass Pill Navbar */}
      <Navbar
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        sakuraEnabled={sakuraEnabled}
        onToggleSakura={() => setSakuraEnabled((prev) => !prev)}
      />

      {/* Full-Width Cutting-Mat Content */}
      <div id="main-portfolio" className="relative mx-auto w-full max-w-[1440px] min-h-screen">
        <main id="main-content">
          <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />

          <Achievements />

          <About />

          <Projects />

          <Certificates />

          <Contact />
        </main>

        <Footer />
      </div>

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
};

export default App;
