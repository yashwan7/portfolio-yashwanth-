import React from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubStats } from './GitHubStats';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  return (
    <section id="home" className="pt-28 pb-8">
      <div className="w-full max-w-6xl mx-auto sm:px-8 px-3.5">

        {/* Top Profile Row: Polaroid + Name/Headline + Scalloped Social Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row items-start gap-5 sm:gap-8"
        >
          {/* Mobile Top Header: Polaroid + Name side-by-side on phone, normal on sm+ */}
          <div className="flex items-center gap-4 sm:block w-full sm:w-auto">
            {/* Tilted White Polaroid Photo with Pushpin */}
            <div className="relative flex-shrink-0 -rotate-6 sm:-ml-4 hover:rotate-0 transition-transform duration-300 mt-1">
              {/* Red/Orange Pushpin */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-400 to-red-600 border border-white/60 shadow-md" />
              <div className="w-[116px] h-[140px] sm:w-40 sm:h-48 bg-white p-1.5 sm:p-2 pb-4 sm:pb-6 rounded-sm shadow-[0_18px_40px_rgba(0,0,0,0.6)] border border-slate-200">
                <div className="w-full h-full overflow-hidden rounded-[2px]">
                  <img
                    src="/images/pfp.jpg"
                    alt="Yashwanth Gowda S N"
                    className="w-full h-full object-cover object-bottom scale-[1.16] origin-[50%_76%]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Mobile-only Name & Headline beside Polaroid */}
            <div className="sm:hidden flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-white tracking-tight leading-tight">
                Yashwanth Gowda S N
              </h1>
              <p className="mt-1 text-[11px] font-mono text-orange-300/90 leading-snug">
                CCE @ KSIT&apos;29 • 9x Hackathon Winner • Backend &amp; Edge AI
              </p>
            </div>
          </div>

          {/* Right Column: Name + Socials + Sticky Note + Taped GitHub Card */}
          <div className="flex-1 w-full min-w-0">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3.5 sm:gap-4 mb-5">
              <div>
                <h1 className="hidden sm:block text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Yashwanth Gowda S N
                </h1>
                <p className="hidden sm:block mt-1 text-xs sm:text-sm font-mono text-orange-300/90 tracking-wide">
                  CCE @ KSIT&apos;29 • 9x Hackathon Winner • Backend &amp; Edge AI Developer
                </p>
                <div className="sm:mt-2.5 flex flex-wrap items-center gap-2">
                  <button
                    onClick={onOpenResumeModal}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium text-white bg-white/[0.08] hover:bg-white/[0.16] border border-white/20 transition-all"
                  >
                    <FileText className="w-3.5 h-3.5 text-orange-300" />
                    <span>Check Resume</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-emerald-200 bg-emerald-500/15 border border-emerald-400/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Team Lead @ IZANAGI
                  </span>
                </div>
              </div>

              {/* Scalloped / Stamp Circular Social Icons */}
              <div className="flex items-center gap-2.5 flex-shrink-0">
                <a
                  href={PERSONAL_INFO.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="X / Twitter"
                  className="w-9 h-9 rounded-full bg-white text-slate-900 border-2 border-dashed border-orange-500/80 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <FaTwitter className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white text-slate-900 border-2 border-dashed border-orange-500/80 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  className="w-9 h-9 rounded-full bg-white text-slate-900 border-2 border-dashed border-orange-500/80 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  title="Email"
                  className="w-9 h-9 rounded-full bg-white text-slate-900 border-2 border-dashed border-orange-500/80 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Cream / Yellow Sticky Note Bio Card */}
            <div className="relative mb-6 rotate-[0.8deg] hover:rotate-0 transition-transform duration-300 rounded-none bg-[#fdf0c4] text-slate-800 p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-amber-200/80">
              <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed font-sans">
                <li className="flex items-start gap-2.5">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span>
                    I am a B.E. <strong className="font-semibold text-slate-950">Computer &amp; Communication Engineering (CCE)</strong> student at <strong className="font-semibold text-slate-950">KSIT, Bengaluru</strong> (2025–2029), after completing <strong className="font-semibold text-slate-950">PUC (11th &amp; 12th, PCME — Electronics) at RNS</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span>
                    I lead <strong className="font-semibold text-slate-950">Team IZANAGI</strong>, engineering offline-first <strong className="font-semibold text-slate-950">Edge AI &amp; INT8 TinyML</strong> embedded systems alongside resilient backend architectures.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span>
                    I love building at hackathons — <strong className="font-semibold text-slate-950">9x Hackathon Winner</strong>, recently winning 1st Place at <strong className="font-semibold text-slate-950">Hacker Town 2026 (BMSCE)</strong> and <strong className="font-semibold text-slate-950">Bits2Wave 2026 (1/1550 teams)</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span>
                    I actively solve DSA &amp; systems problems — <strong className="font-semibold text-slate-950">300+ LeetCode</strong> solved (1587 rating) and open-source builder on{' '}
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold text-slate-950 hover:text-orange-700"
                    >
                      GitHub
                    </a>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-orange-600 font-bold mt-0.5">•</span>
                  <span>
                    Open to <strong className="font-semibold text-slate-950">Software Engineering, Backend &amp; Embedded AI Internships</strong> —{' '}
                    <a href="#contact" className="underline font-semibold text-slate-950 hover:text-orange-700">
                      let&apos;s connect
                    </a>!
                  </span>
                </li>
              </ul>
            </div>

            {/* Taped White Paper GitHub Contribution Card (slightly narrower than yellow note on desktop) */}
            <div className="w-full sm:w-[86%]">
              <GitHubStats />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
