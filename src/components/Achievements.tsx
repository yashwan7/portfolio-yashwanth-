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

  // Organic, non-uniform scalloped fairy-light loops wrapped around the curved twine rope
  const loopSpecs = [
    { span: 0.055, sag: 18, sway: -4, tilt: -6 },
    { span: 0.068, sag: 26, sway: 5, tilt: 4 },
    { span: 0.052, sag: 16, sway: -3, tilt: -3 },
    { span: 0.072, sag: 29, sway: 6, tilt: 5 },
    { span: 0.058, sag: 20, sway: -5, tilt: -4 },
    { span: 0.064, sag: 24, sway: 4, tilt: 3 },
    { span: 0.050, sag: 15, sway: -2, tilt: -5 },
    { span: 0.070, sag: 28, sway: 5, tilt: 4 },
    { span: 0.060, sag: 21, sway: -4, tilt: -3 },
    { span: 0.066, sag: 25, sway: 3, tilt: 6 },
    { span: 0.054, sag: 17, sway: -5, tilt: -4 },
    { span: 0.071, sag: 27, sway: 4, tilt: 3 },
    { span: 0.056, sag: 19, sway: -3, tilt: -5 },
    { span: 0.065, sag: 23, sway: 5, tilt: 4 },
    { span: 0.058, sag: 18, sway: -4, tilt: -3 },
  ];

  const totalSpan = loopSpecs.reduce((acc, s) => acc + s.span, 0);
  let cursorT = 0.025;
  const wrapLoops = loopSpecs.map((spec, i) => {
    const normSpan = (spec.span / totalSpan) * 0.95;
    const t0 = cursorT;
    const t1 = cursorT + normSpan;
    cursorT = t1;
    const tMid = (t0 + t1) / 2;

    const x0 = t0 * 1440;
    const y0 = getCurveY(t0);
    const x1 = t1 * 1440;
    const y1 = getCurveY(t1);
    const xCtrl = tMid * 1440 + spec.sway;
    const yCtrl = getCurveY(tMid) + spec.sag;

    // Exact midpoint (t=0.5) on quadratic Bezier
    const bulbX = 0.25 * x0 + 0.5 * xCtrl + 0.25 * x1;
    const bulbY = 0.25 * y0 + 0.5 * yCtrl + 0.25 * y1;

    return {
      path: `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${xCtrl.toFixed(1)} ${yCtrl.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      bulbX,
      bulbY,
      tilt: spec.tilt,
      delay: `${(i % 5) * 0.35}s`,
    };
  });

  return (
    <section id="achievements" className="py-10 relative overflow-hidden">
      {/* Minimal Header matching Parth's Hackathons 🏆 */}
      <div className="max-w-6xl mx-auto sm:px-8 px-4 mb-4 flex items-end justify-between">
        <div>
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
        <span className="lg:hidden text-[10px] font-mono text-emerald-200/75 bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
          Swipe cards →
        </span>
      </div>

      {/* Full-Width 2 Rows of 5 Clipped Cards on Curved Rope with Fairy Lights */}
      <div className="w-full px-3 sm:px-6 lg:px-8 space-y-12">
        {rows.map((rowItems, rowIdx) => (
          <div key={`wire-row-${rowIdx}`} className="relative pt-6">
            {/* Curved Sagging Rope + Dangling Fairy Lights SVG */}
            <svg
              viewBox="0 0 1440 70"
              preserveAspectRatio="none"
              className="block absolute top-1 lg:top-0 left-0 w-full h-[46px] lg:h-[64px] pointer-events-none z-10 overflow-visible"
            >
              <defs>
                <filter id={`bulb-glow-${rowIdx}`} x="-150%" y="-150%" width="400%" height="400%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id={`bulb-halo-${rowIdx}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(254, 240, 138, 0.55)" />
                  <stop offset="50%" stopColor="rgba(251, 191, 36, 0.2)" />
                  <stop offset="100%" stopColor="rgba(251, 191, 36, 0)" />
                </radialGradient>
              </defs>

              {/* Left & Right Masking Tape */}
              <rect x="14" y="2" width="44" height="18" fill="rgba(217, 192, 140, 0.52)" transform="rotate(-14 36 11)" />
              <rect x="1382" y="2" width="44" height="18" fill="rgba(217, 192, 140, 0.52)" transform="rotate(14 1404 11)" />

              {/* Natural Curved Twine Rope */}
              <path
                d="M 0 10 Q 720 44 1440 10"
                fill="none"
                stroke="#8c693e"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <path
                d="M 0 9.2 Q 720 43.2 1440 9.2"
                fill="none"
                stroke="#bfa070"
                strokeWidth="1"
                strokeLinecap="round"
              />

              {/* Wrapped Organic Fairy-Light Wire + Glowing Bulbs */}
              {wrapLoops.map((loop, bIdx) => (
                <g key={bIdx}>
                  <path
                    d={loop.path}
                    fill="none"
                    stroke="#a17d4d"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <g transform={`rotate(${loop.tilt} ${loop.bulbX.toFixed(1)} ${loop.bulbY.toFixed(1)})`}>
                    {/* Soft ambient warm glow halo */}
                    <circle
                      cx={loop.bulbX}
                      cy={loop.bulbY + 5}
                      r="14"
                      fill={`url(#bulb-halo-${rowIdx})`}
                      className="animate-pulse"
                      style={{ animationDelay: loop.delay }}
                    />
                    {/* Tiny bulb socket */}
                    <rect
                      x={loop.bulbX - 2}
                      y={loop.bulbY - 1}
                      width="4"
                      height="3.5"
                      rx="1"
                      fill="#cfc0a6"
                    />
                    {/* Glowing teardrop bulb */}
                    <ellipse
                      cx={loop.bulbX}
                      cy={loop.bulbY + 5.5}
                      rx="3"
                      ry="4.2"
                      fill="#fde68a"
                      filter={`url(#bulb-glow-${rowIdx})`}
                    />
                    {/* Warm-white inner filament core */}
                    <ellipse
                      cx={loop.bulbX}
                      cy={loop.bulbY + 5}
                      rx="1.4"
                      ry="2"
                      fill="#ffffff"
                    />
                  </g>
                </g>
              ))}
            </svg>

            <div className="flex lg:grid lg:grid-cols-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-4 lg:gap-5 px-2 lg:px-0 pb-3 lg:pb-0 relative z-20 scrollbar-none">
              {rowItems.map((item, idx) => (
                <div
                  key={`clip-${item.id}`}
                  className={`w-[68vw] max-w-[250px] lg:w-full lg:max-w-none flex-shrink-0 snap-center relative flex flex-col items-center ${cardSagOffsets[idx] || ''} ${
                    (idx + rowIdx) % 2 === 0 ? 'animate-clip-swing' : 'animate-clip-swing-alt'
                  }`}
                  style={{ animationDelay: `${(idx + rowIdx * 2) * 0.4}s` }}
                >
                  {/* Slightly Longer Tilted 3D Wooden Clothespin */}
                  <div className={`relative z-30 flex flex-col items-center -mt-2 -mb-3.5 ${clipTilts[idx] || ''}`}>
                    <div className="w-4 h-10 rounded-[2px] bg-gradient-to-b from-[#e6b15c] via-[#cc8c33] to-[#9b6218] border border-amber-200/45 shadow-[0_5px_12px_rgba(0,0,0,0.55)] flex flex-col justify-between py-2 items-center relative">
                      {/* Center wooden split line */}
                      <span className="absolute inset-y-1 left-1/2 -translate-x-1/2 w-[1px] bg-black/20" />
                      {/* Metal spring coil */}
                      <span className="w-full h-[2px] bg-slate-300/85 z-10" />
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
        <div className="max-w-6xl mx-auto mb-5 flex items-center justify-between flex-wrap gap-2">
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

        <div className="flex lg:grid lg:grid-cols-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-3 lg:gap-3.5 pb-3 lg:pb-0 scrollbar-none">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={`detail-${item.id}`}
              className="w-[78vw] max-w-[290px] lg:w-full lg:max-w-none flex-shrink-0 snap-center p-3.5 rounded-xl bg-[#072119]/90 border border-white/15 hover:border-orange-300/50 transition-all flex flex-col justify-between shadow-lg"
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
