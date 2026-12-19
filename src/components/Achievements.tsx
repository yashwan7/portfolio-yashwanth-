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

        {/* Swinging Clipped Hackathon Board */}
        <div className="relative mb-20 pt-4">
          {/* Hanging Wire */}
          <div className="hidden sm:block absolute top-4 left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {ACHIEVEMENTS.slice(0, 4).map((item, idx) => (
              <div
                key={`clip-${item.id}`}
                className={`relative flex flex-col items-center ${
                  idx % 2 === 0 ? 'animate-clip-swing' : 'animate-clip-swing-alt'
                }`}
                style={{ animationDelay: `${idx * 0.45}s` }}
              >
                {/* Metallic Binder Clip */}
                <div className="relative z-20 flex flex-col items-center -mb-2.5">
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 bg-[#060a12] shadow-md" />
                  <div className="w-7 h-3.5 rounded-t-sm bg-gradient-to-b from-slate-300 to-slate-500 border border-slate-200/60 shadow-lg -mt-1" />
                </div>

                {/* Clipped Polaroid Card */}
                <a
                  href={item.link || '#achievements'}
                  target={item.link ? '_blank' : undefined}
                  rel={item.link ? 'noopener noreferrer' : undefined}
                  className="w-full p-2.5 pb-3.5 rounded-xl bg-[#0d1424]/95 border border-sky-400/20 hover:border-sky-400/60 shadow-2xl transition-all duration-300 hover:scale-[1.03] group block"
                >
                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-black/80 border border-white/10 mb-2.5">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <span className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-sky-400/30 text-[9px] font-mono text-sky-300">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-white line-clamp-1 group-hover:text-sky-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[10px] font-mono text-slate-400 line-clamp-1 mt-0.5">
                    {item.subtitle}
                  </p>
                </a>
              </div>
            ))}
          </div>
        </div>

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
