import React, { useState } from 'react';
import { CatCursor } from './components/CatCursor';
import { SakuraAmbient } from './components/SakuraAmbient';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { Achievements } from './components/Achievements';
import { LeetCodeStats } from './components/LeetCodeStats';
import { ResumeSection, ResumeModal } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [sakuraEnabled, setSakuraEnabled] = useState(true);

  const ShojiDivider = () => (
    <div className="my-5 flex items-center gap-3 px-4 sm:px-8 select-none" aria-hidden="true">
      <div className="flex-1 border-b border-dashed border-white/[0.08]" />
      <span className="text-[10px] tracking-[0.25em] text-red-400/50">
        ◈ ✦ ◈
      </span>
      <div className="flex-1 border-b border-dashed border-white/[0.08]" />
    </div>
  );

  return (
    <div className="min-h-screen bg-cutting-mat text-slate-100 relative selection:bg-sky-500/25 selection:text-white font-sans">
      
      {/* Ambient Sakura & Crimson Embers */}
      <SakuraAmbient enabled={sakuraEnabled} />

      {/* Cute Interactive Cat Cursor */}
      <CatCursor />

      {/* Minimal Top Header Navbar */}
      <Navbar
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        sakuraEnabled={sakuraEnabled}
        onToggleSakura={() => setSakuraEnabled((prev) => !prev)}
      />

      {/* Main Outer Container Frame — Full Width Utilization */}
      <div id="main-portfolio" className="relative mx-auto w-full max-w-[1380px] px-2 sm:px-6 lg:px-10 min-h-screen">
        {/* Inner Content Area */}
        <div className="w-full relative">
          <main id="main-content">
            <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />

            <ShojiDivider />

            <About />

            <ShojiDivider />

            <Achievements />

            <ShojiDivider />

            <Certificates />

            <ShojiDivider />

            <Projects />

            <ShojiDivider />

            <TechStack />

            <ShojiDivider />

            <LeetCodeStats />

            <ShojiDivider />

            <ResumeSection onOpenModal={() => setIsResumeModalOpen(true)} />

            <ShojiDivider />

            <Contact />
          </main>

          {/* Minimal Footer */}
          <Footer />
        </div>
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
