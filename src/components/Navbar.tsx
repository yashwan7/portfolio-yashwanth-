import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onOpenResumeModal: () => void;
  sakuraEnabled?: boolean;
  onToggleSakura?: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'certificates', label: 'Certs', href: '#certificates' },
  { id: 'achievements', label: 'Wins', href: '#achievements' },
  { id: 'contact', label: 'Links', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [activeTab, setActiveTab] = useState<string>('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 p-1.5 rounded-full bg-white/[0.08] backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.55)] max-w-[96vw] overflow-x-auto scrollbar-none"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveTab(item.id)}
              className={`relative px-2.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                isActive ? 'text-white' : 'text-slate-300/80 hover:text-white'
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
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-6 sm:w-7 h-[3px] rounded-full bg-white shadow-[0_0_12px_2px_rgba(255,255,255,0.85)]"
                  />
                </>
              )}
              <span>{item.label}</span>
            </a>
          );
        })}

        <button
          onClick={onOpenResumeModal}
          className="ml-0.5 sm:ml-1 px-3.5 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-white bg-white/[0.06] hover:bg-white/[0.16] border border-white/25 transition-all duration-200 active:scale-95 whitespace-nowrap"
        >
          Check Resume
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
