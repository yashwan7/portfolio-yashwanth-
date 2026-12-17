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
import { GitHubStats } from './components/GitHubStats';
import { LeetCodeStats } from './components/LeetCodeStats';
import { ResumeSection, ResumeModal } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [sakuraEnabled, setSakuraEnabled] = useState(true);

  const ShojiDivider = ({ kanji }: { kanji: string }) => (
    <div className="my-5 flex items-center gap-3 px-4 sm:px-8 select-none" aria-hidden="true">
      <div className="flex-1 border-b border-dashed border-white/[0.08]" />
      <span className="font-jp text-[10px] tracking-[0.25em] text-red-400/50">
        ◈ {kanji} ◈
      </span>
      <div className="flex-1 border-b border-dashed border-white/[0.08]" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#121212] bg-seigaiha-subtle text-slate-100 relative selection:bg-red-500/25 selection:text-white font-sans">
      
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

      {/* Main Outer Container Frame */}
      <div id="main-portfolio" className="relative mx-auto max-w-4xl min-h-screen">
        
        {/* Left Side Hatched Border Column + Vertical Japanese Rail */}
        <div className="absolute left-0 top-0 w-[60px] h-full overflow-hidden sm:block hidden pointer-events-none z-10">
          <div
            className="absolute opacity-[0.05] inset-0 w-[60px] h-full border-r border-white"
            style={{
              backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 2px, currentColor 2px, currentColor 3px, transparent 3px, transparent 6px)'
            }}
          />
          <div className="sticky top-28 flex flex-col items-center py-6">
            <span className="writing-vertical font-jp text-[11px] tracking-[0.35em] text-white/20">
              イザナギ・限界を超えて
            </span>
          </div>
        </div>

        {/* Right Side Hatched Border Column + Vertical Japanese Rail */}
        <div className="absolute right-0 top-0 w-[60px] h-full overflow-hidden sm:block hidden pointer-events-none z-10">
          <div
            className="absolute opacity-[0.05] inset-0 w-[60px] h-full border-l border-white"
            style={{
              backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 2px, currentColor 2px, currentColor 3px, transparent 3px, transparent 6px)'
            }}
          />
          <div className="sticky top-28 flex flex-col items-center py-6">
            <span className="writing-vertical font-jp text-[11px] tracking-[0.35em] text-red-400/25">
              東京×ベンガルール・稼働中
            </span>
          </div>
        </div>

        {/* Inner Content Area */}
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl relative">
          <main id="main-content">
            <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />

            <ShojiDivider kanji="序" />

            <About />

            <ShojiDivider kanji="実績" />

            <Projects />

            <ShojiDivider kanji="統計" />

            <GitHubStats />

            <ShojiDivider kanji="算法" />

            <LeetCodeStats />

            <ShojiDivider kanji="技術" />

            <TechStack />

            <ShojiDivider kanji="資格" />

            <Certificates />

            <ShojiDivider kanji="栄誉" />

            <Achievements />

            <ShojiDivider kanji="履歴" />

            <ResumeSection onOpenModal={() => setIsResumeModalOpen(true)} />

            <ShojiDivider kanji="連絡" />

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
