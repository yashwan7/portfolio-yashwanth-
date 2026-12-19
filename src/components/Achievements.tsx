import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Trophy, ExternalLink } from 'lucide-react';

export const Achievements: React.FC = () => {
  const rows = [ACHIEVEMENTS.slice(0, 5), ACHIEVEMENTS.slice(5, 10)];

  return (
    <section id="achievements" className="py-10 relative">
      {/* Minimal Header matching Parth's Hackathons 🏆 */}
      <div className="max-w-5xl mx-auto sm:px-8 px-4 mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Hackathons
          </h2>
          <span className="w-8 h-8 rounded-full bg-white text-orange-500 flex items-center justify-center shadow-md">
            <Trophy className="w-4 h-4" />
          </span>
        </div>
        <div className="w-10 h-[2px] bg-white/80 mt-2" />
      </div>

      {/* Full-Width 2 Rows of 5 Clipped Cards with Wooden Clothespins & String Lights */}
      <div className="w-full px-3 sm:px-6 lg:px-8 space-y-12">
        {rows.map((rowItems, rowIdx) => (
          <div key={`wire-row-${rowIdx}`} className="relative pt-5">
            {/* Hanging Wire with Left/Right Masking Tape */}
            <div className="hidden lg:block absolute top-5 left-0 right-0 h-[2px] bg-gradient-to-r from-[#d4b886]/30 via-[#e5c995]/75 to-[#d4b886]/30" />
            <div className="hidden lg:block absolute top-2.5 left-1 w-10 h-5 bg-[#d9c08c]/45 -rotate-12 pointer-events-none" />
            <div className="hidden lg:block absolute top-2.5 right-1 w-10 h-5 bg-[#d9c08c]/45 rotate-12 pointer-events-none" />

            {/* Warm Glowing Fairy Lights */}
            <div className="hidden lg:flex absolute top-[14px] left-10 right-10 justify-between pointer-events-none z-10">
              {Array.from({ length: 14 }).map((_, bulbIdx) => (
                <span
                  key={bulbIdx}
                  className="w-2.5 h-2.5 rounded-full bg-amber-200 shadow-[0_0_14px_4px_rgba(253,224,71,0.85)] animate-pulse"
                  style={{ animationDelay: `${(bulbIdx + rowIdx * 4) * 0.22}s` }}
                />
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 pt-2">
              {rowItems.map((item, idx) => (
                <div
                  key={`clip-${item.id}`}
                  className={`relative flex flex-col items-center ${
                    (idx + rowIdx) % 2 === 0 ? 'animate-clip-swing' : 'animate-clip-swing-alt'
                  }`}
                  style={{ animationDelay: `${(idx + rowIdx * 2) * 0.4}s` }}
                >
                  {/* Wooden Clothespin Clip */}
                  <div className="relative z-20 flex flex-col items-center -mb-3">
                    <div className="w-3.5 h-7 rounded-[2px] bg-gradient-to-b from-[#e0a854] via-[#c7862d] to-[#9a6219] border border-amber-200/40 shadow-lg flex flex-col justify-between py-1 items-center">
                      <span className="w-full h-[1px] bg-black/25" />
                      <span className="w-full h-[1px] bg-black/25" />
                    </div>
                  </div>

                  {/* White Polaroid Card */}
                  <div className="w-full h-full p-2.5 pb-3.5 rounded-[4px] bg-[#faf9f5] text-slate-900 border border-stone-200 shadow-[0_18px_38px_rgba(0,0,0,0.5)] hover:shadow-[0_22px_45px_rgba(0,0,0,0.65)] transition-all duration-300 hover:scale-[1.03] flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-[16/10] w-full rounded-[2px] overflow-hidden bg-slate-900 mb-2.5">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        )}
                      </div>

                      <p className="text-[11px] font-semibold text-[#d96b38] flex items-center gap-1 mb-0.5 line-clamp-1">
                        <span>🏆</span>
                        <span>{item.date}</span>
                      </p>

                      <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 leading-snug line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2 mt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-stone-200/80 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-500 truncate max-w-[75%]">
                        {item.organization}
                      </span>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Verify Achievement"
                          className="p-1 rounded bg-stone-100 hover:bg-orange-100 text-slate-600 hover:text-orange-700 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
