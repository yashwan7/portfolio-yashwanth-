import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onOpenResumeModal: () => void;
  sakuraEnabled?: boolean;
  onToggleSakura?: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'achievements', label: 'Hackathons', href: '#achievements' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'contact', label: 'Links', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [activeTab, setActiveTab] = useState<string>('about');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      let currentId = NAV_ITEMS[0].id;
      let bestTop = -Infinity;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop > bestTop) {
          bestTop = el.offsetTop;
          currentId = item.id;
        }
      }
      setActiveTab(currentId);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-3 sm:top-4 z-50 flex justify-center px-2 sm:px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-0.5 sm:gap-1 p-1.5 rounded-2xl sm:rounded-full bg-white/[0.08] backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveTab(item.id)}
              className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                isActive ? 'text-white' : 'text-slate-300/85 hover:text-white'
              }`}
            >
              {isActive && (
                <>
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/[0.12] -z-10"
                  />
                  <motion.span
                    layoutId="activeNavGlow"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute -top-[7px] left-0 right-0 mx-auto w-6 sm:w-7 h-[3px] rounded-full bg-white shadow-[0_0_12px_2px_rgba(255,255,255,0.85)]"
                  />
                </>
              )}
              <span>{item.label}</span>
            </a>
          );
        })}

        <button
          onClick={onOpenResumeModal}
          className="ml-0.5 sm:ml-1 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white bg-white/[0.08] hover:bg-white/[0.18] border border-white/25 transition-all duration-200 active:scale-95 whitespace-nowrap"
        >
          Resume
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
