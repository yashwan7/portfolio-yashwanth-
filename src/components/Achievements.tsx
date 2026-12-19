import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Trophy, Award, Medal, Star, Calendar, ExternalLink } from 'lucide-react';

export const Achievements: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'Award': return Award;
      case 'Hackathon': return Trophy;
      case 'Competition': return Medal;
      default: return Star;
    }
  };

  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/25">
            Honors & Milestones
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4">
            Awards & <span className="text-gradient-hybrid">Hackathon Podia</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            Pinned hackathon victories and chronological milestone timeline of national competitions and engineering honors.
          </p>
        </motion.div>

        {/* Swinging Clipped Hackathon Board — 2 Rows of 5 with Warm String Lights */}
        {[ACHIEVEMENTS.slice(0, 5), ACHIEVEMENTS.slice(5, 10)].map((rowItems, rowIdx) => (
          <div key={`wire-row-${rowIdx}`} className="relative mb-14 pt-5">
            {/* Hanging Wire */}
            <div className="hidden lg:block absolute top-5 left-2 right-2 h-[2px] bg-gradient-to-r from-transparent via-amber-200/45 to-transparent" />

            {/* Warm Glowing String Lights */}
            <div className="hidden lg:flex absolute top-[14px] left-8 right-8 justify-between pointer-events-none z-10">
              {Array.from({ length: 11 }).map((_, bulbIdx) => (
                <span
                  key={bulbIdx}
                  className="w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_12px_3px_rgba(252,211,77,0.75)] animate-pulse"
                  style={{ animationDelay: `${(bulbIdx + rowIdx * 3) * 0.25}s` }}
                />
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 pt-2">
              {rowItems.map((item, idx) => (
                <div
                  key={`clip-${item.id}`}
                  className={`relative flex flex-col items-center ${
                    (idx + rowIdx) % 2 === 0 ? 'animate-clip-swing' : 'animate-clip-swing-alt'
                  }`}
                  style={{ animationDelay: `${(idx + rowIdx * 2) * 0.4}s` }}
                >
                  {/* Metallic Binder Clip */}
                  <div className="relative z-20 flex flex-col items-center -mb-2.5">
                    <div className="w-3 h-3 rounded-full border-2 border-slate-300 bg-[#060a12] shadow-md" />
                    <div className="w-6 h-3 rounded-t-sm bg-gradient-to-b from-slate-300 to-slate-500 border border-slate-200/60 shadow-lg -mt-1" />
                  </div>

                  {/* Clipped Polaroid Card */}
                  <a
                    href={item.link || '#achievements'}
                    target={item.link ? '_blank' : undefined}
                    rel={item.link ? 'noopener noreferrer' : undefined}
                    className="w-full p-2 pb-3 rounded-lg bg-[#f8fafc] text-slate-900 border border-slate-200 hover:border-sky-400 shadow-[0_16px_35px_rgba(0,0,0,0.55)] transition-all duration-300 hover:scale-[1.04] group block"
                  >
                    <div className="relative aspect-[4/3] w-full rounded overflow-hidden bg-slate-900 mb-2">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 backdrop-blur-md text-[8px] font-mono text-amber-300">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="text-[11px] font-bold text-slate-900 line-clamp-1 group-hover:text-sky-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[9px] font-mono text-slate-600 line-clamp-1 mt-0.5">
                      {item.subtitle}
                    </p>
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Central Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-ice-500 via-copper-500 to-ice-600 opacity-30 -translate-x-1/2" />

          <div className="space-y-12">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = getIcon(item.type);
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-obsidian-950 border-2 border-ice-400 text-ice-400 flex items-center justify-center shadow-lg shadow-ice-500/20">
                      <Icon className="w-5 h-5 text-copper-400" />
                    </div>
                  </div>

                  {/* Achievement Content Card */}
                  <div className={`w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0 ${isEven ? 'sm:pr-0' : 'sm:pl-0'}`}>
                    <div className="glass-card apple-glass-hover netflix-card-hover p-6 rounded-3xl border border-white/10 relative overflow-hidden group">
                      
                      {/* Image Preview if available */}
                      {item.image && (
                        <div className="aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden mb-4 bg-black/60 border border-white/5 flex items-center justify-center">
                          {/* // Upload award image here */}
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-copper-500/10 border border-copper-500/30 text-copper-400 text-[11px] font-mono">
                          {item.type}
                        </span>
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      </div>

                      {/* // Add achievement details */}
                      <h3 className="text-lg font-bold text-white group-hover:text-ice-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs font-mono text-ice-400 font-semibold mt-0.5">
                        {item.subtitle} — {item.organization}
                      </p>
                      
                      <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                        {item.description}
                      </p>

                      {item.link && (
                        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-end">
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-800/80 hover:bg-neutral-700/80 text-xs font-mono text-slate-300 hover:text-white transition-all border border-white/10"
                          >
                            <span>Verify Post</span>
                            <ExternalLink className="w-3 h-3 text-copper-400" />
                          </a>
                        </div>
                      )}

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
