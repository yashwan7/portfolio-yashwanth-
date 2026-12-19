import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Trophy, ExternalLink } from 'lucide-react';

// Quadratic Bezier point helper for sagging rope & dangling lights
const getCurveY = (t: number, y0 = 10, y1 = 44, y2 = 10) =>
  (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y2;

export const Achievements: React.FC = () => {
  const rows = [ACHIEVEMENTS.slice(0, 5), ACHIEVEMENTS.slice(5, 10)];

  // Vertical sag offsets so each of the 5 cards clips right onto the curved rope
  const cardSagOffsets = ['lg:mt-0', 'lg:mt-3', 'lg:mt-5', 'lg:mt-3', 'lg:mt-0'];
  const clipTilts = ['-rotate-6', 'rotate-3', '-rotate-3', 'rotate-6', '-rotate-6'];

  // Scalloped fairy-light loops wrapped around the curved twine rope
  const loopCount = 16;
  const wrapLoops = Array.from({ length: loopCount }).map((_, i) => {
    const t0 = 0.03 + (i / loopCount) * 0.94;
    const t1 = 0.03 + ((i + 1) / loopCount) * 0.94;
    const tMid = (t0 + t1) / 2;

    const x0 = t0 * 1440;
    const y0 = getCurveY(t0);
    const x1 = t1 * 1440;
    const y1 = getCurveY(t1);
    const xMid = tMid * 1440;
    const yMid = getCurveY(tMid);

    // At t=0.5 of quadratic Bezier Q(x0,y0 -> xMid,yMid+22 -> x1,y1), the loop bottom is yMid + 11
    return {
      path: `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${xMid.toFixed(1)} ${(yMid + 22).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      bulbX: xMid,
      bulbY: yMid + 11,
      delay: `${(i % 6) * 0.25}s`,
    };
  });

  return (
    <section id="achievements" className="py-10 relative overflow-hidden">
      {/* Minimal Header matching Parth's Hackathons 🏆 */}
      <div className="max-w-5xl mx-auto sm:px-8 px-4 mb-4">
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

      {/* Full-Width 2 Rows of 5 Clipped Cards on Curved Rope with Fairy Lights */}
      <div className="w-full px-3 sm:px-6 lg:px-8 space-y-12">
        {rows.map((rowItems, rowIdx) => (
          <div key={`wire-row-${rowIdx}`} className="relative pt-6">
            {/* Curved Sagging Rope + Dangling Fairy Lights SVG (Desktop) */}
            <svg
              viewBox="0 0 1440 70"
              preserveAspectRatio="none"
              className="hidden lg:block absolute top-0 left-0 w-full h-[64px] pointer-events-none z-10 overflow-visible"
            >
              <defs>
                <filter id={`bulb-glow-${rowIdx}`} x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Left & Right Masking Tape */}
              <rect x="14" y="2" width="44" height="18" fill="rgba(217, 192, 140, 0.55)" transform="rotate(-14 36 11)" />
              <rect x="1382" y="2" width="44" height="18" fill="rgba(217, 192, 140, 0.55)" transform="rotate(14 1404 11)" />

              {/* Thick Curved Twine Rope */}
              <path
                d="M 0 10 Q 720 44 1440 10"
                fill="none"
                stroke="#8f6c41"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path
                d="M 0 9 Q 720 43 1440 9"
                fill="none"
                stroke="#bfa070"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Wrapped Scalloped Fairy-Light Wire + Teardrop Bulbs */}
              {wrapLoops.map((loop, bIdx) => (
                <g key={bIdx}>
                  {/* Draping wire loop wrapping around the rope */}
                  <path
                    d={loop.path}
                    fill="none"
                    stroke="#a88454"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  {/* Tiny bulb socket */}
                  <rect
                    x={loop.bulbX - 2}
                    y={loop.bulbY - 1}
                    width="4"
                    height="3.5"
                    rx="1"
                    fill="#d6c5a9"
                  />
                  {/* Warm glowing teardrop bulb */}
                  <ellipse
                    cx={loop.bulbX}
                    cy={loop.bulbY + 5.5}
                    rx="3"
                    ry="4.2"
                    fill="#fef08a"
                    filter={`url(#bulb-glow-${rowIdx})`}
                    className="animate-pulse"
                    style={{ animationDelay: loop.delay }}
                  />
                </g>
              ))}
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 relative z-20">
              {rowItems.map((item, idx) => (
                <div
                  key={`clip-${item.id}`}
                  className={`relative flex flex-col items-center ${cardSagOffsets[idx] || ''} ${
                    (idx + rowIdx) % 2 === 0 ? 'animate-clip-swing' : 'animate-clip-swing-alt'
                  }`}
                  style={{ animationDelay: `${(idx + rowIdx * 2) * 0.4}s` }}
                >
                  {/* Tilted 3D Wooden Clothespin */}
                  <div className={`relative z-30 flex flex-col items-center -mb-3 ${clipTilts[idx] || ''}`}>
                    <div className="w-3.5 h-8 rounded-[2px] bg-gradient-to-b from-[#e6b15c] via-[#cc8c33] to-[#9b6218] border border-amber-200/45 shadow-[0_4px_10px_rgba(0,0,0,0.5)] flex flex-col justify-between py-1.5 items-center relative">
                      {/* Center wooden split line */}
                      <span className="absolute inset-y-1 left-1/2 -translate-x-1/2 w-[1px] bg-black/20" />
                      {/* Metal spring coil */}
                      <span className="w-full h-[2px] bg-slate-300/80 z-10" />
                      <span className="w-full h-[1.5px] bg-black/25 z-10" />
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

      {/* Compact In-Detail Victory Log (5 per row — zero long scroll) */}
      <div className="w-full px-3 sm:px-6 lg:px-8 mt-14">
        <div className="max-w-5xl mx-auto mb-5 flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Victory Breakdown <span className="font-serif italic font-normal text-orange-300">in detail</span>
            </h3>
            <div className="w-8 h-[2px] bg-white/60 mt-1.5" />
          </div>
          <span className="text-[11px] font-mono text-emerald-200/80 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
            {ACHIEVEMENTS.length} Podiums &amp; Honors
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={`detail-${item.id}`}
              className="p-3.5 rounded-xl bg-[#072119]/90 border border-white/15 hover:border-orange-300/50 transition-all flex flex-col justify-between shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-1.5 mb-1.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-orange-500/15 text-orange-300 border border-orange-400/25">
                    {item.type}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 truncate">
                    {item.date}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white leading-snug">
                  {item.title}
                </h4>
                <p className="text-[11px] font-mono text-emerald-300 mt-0.5 leading-snug">
                  {item.subtitle}
                </p>
                <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                  {item.organization}
                </p>

                <p className="text-[11px] text-slate-200/90 leading-relaxed mt-2">
                  {item.description}
                </p>
              </div>

              {item.link && (
                <div className="mt-3 pt-2 border-t border-white/10 flex justify-end">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-mono text-orange-300 hover:text-orange-200 transition-colors"
                  >
                    <span>Verify Post</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
