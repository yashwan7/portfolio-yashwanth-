import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CERTIFICATES, Certificate } from '../data/portfolioData';
import { ExternalLink, Eye, X } from 'lucide-react';

export const Certificates: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);

  const categories = ['All', 'Hackathons', 'Competitive Coding'];

  const filteredCertificates = CERTIFICATES.filter((cert) => {
    return selectedCategory === 'All' || cert.category === selectedCategory;
  });

  return (
    <section id="certificates" className="py-10 relative">
      <div className="w-full px-3 sm:px-6 lg:px-8">

        {/* Header matching "Certificates pinned up" */}
        <div className="max-w-5xl mx-auto mb-8 flex items-end justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Certificates <span className="font-serif italic font-normal text-orange-300">pinned up</span>
            </h2>
            <div className="w-10 h-[2px] bg-white/80 mt-2" />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-900 font-semibold shadow-md'
                    : 'text-white/75 bg-white/[0.06] hover:bg-white/[0.14] border border-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Pinned White Certificate Cards Grid (2-col on Phone, 4-col on Laptop) */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredCertificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className={`relative pt-2 ${
                idx % 2 === 0 ? '-rotate-[0.5deg]' : 'rotate-[0.5deg]'
              } hover:rotate-0 transition-transform duration-300`}
            >
              {/* Red/Orange Pushpin */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-3 h-3 rounded-full bg-gradient-to-br from-orange-400 to-red-600 border border-white/70 shadow-md" />

              <div className="h-full p-3 rounded-xl bg-[#faf9f5] text-slate-900 border border-stone-200 shadow-[0_16px_36px_rgba(0,0,0,0.5)] hover:shadow-[0_22px_45px_rgba(0,0,0,0.65)] transition-all flex flex-col justify-between group">
                <div>
                  <div
                    onClick={() => setActiveCert(cert)}
                    className="cursor-pointer relative aspect-[16/10] overflow-hidden rounded-lg bg-slate-900 border border-stone-200 mb-2.5"
                  >
                    <img
                      src={cert.thumbnail}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <span className="text-[10px] font-mono text-[#d95d39] font-semibold block mb-0.5 line-clamp-1">
                    {cert.date} • {cert.issuer}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <div className="pt-2.5 mt-2.5 border-t border-stone-200 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="px-2.5 py-1 rounded-md bg-stone-100 hover:bg-stone-200 text-[10px] font-mono text-slate-700 flex items-center gap-1 font-semibold transition-colors"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Preview</span>
                  </button>

                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-md bg-stone-100 hover:bg-orange-100 text-[10px] font-mono text-slate-700 hover:text-orange-700 flex items-center gap-1 font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Verify</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {activeCert && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <div
                onClick={() => setActiveCert(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              />

              <div className="relative bg-[#181818] max-w-xl w-full rounded-xl border border-white/15 overflow-hidden z-10 p-4 shadow-2xl">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                  <div>
                    <h3 className="text-sm font-bold text-white">{activeCert.title}</h3>
                    <p className="text-xs font-mono text-slate-400">{activeCert.issuer} — {activeCert.date}</p>
                  </div>
                  <button
                    onClick={() => setActiveCert(null)}
                    className="p-1 rounded-lg text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-black border border-white/10 mb-3">
                  <img src={activeCert.thumbnail} alt={activeCert.title} className="w-full h-full object-contain" />
                </div>

                <div className="flex items-center justify-end">
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 text-white font-mono text-xs flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Verify Credential</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Certificates;
