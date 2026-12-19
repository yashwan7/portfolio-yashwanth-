import React from 'react';
import { GraduationCap, Code2, Cpu, Server, Database } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const stackGroups = [
    {
      label: 'Languages',
      icon: Code2,
      items: ['Java', 'Python', 'C', 'C++', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      label: 'Backend & Cloud',
      icon: Server,
      items: ['Spring Boot', 'Spring Cloud Gateway', 'FastAPI', 'Node.js', 'Docker', 'Kubernetes', 'Redis', 'Kafka'],
    },
    {
      label: 'Edge AI & Embedded',
      icon: Cpu,
      items: ['TinyML', 'TFLite Micro', 'INT8 Quantization', 'NXP FRDM-MCXN236', 'ESP32', 'Arduino UNO Q', 'ESP-NOW'],
    },
    {
      label: 'AI & Databases',
      icon: Database,
      items: ['LangChain', 'RAG', 'ChromaDB', 'Ollama / Qwen', 'Gemini API', 'PostgreSQL', 'MySQL', 'MongoDB'],
    },
  ];

  return (
    <section id="about" className="py-10 relative">
      <div className="max-w-6xl mx-auto sm:px-8 px-4">
        <div className="relative rounded-xl bg-[#f8fafc] text-slate-900 p-6 sm:p-8 shadow-[0_22px_50px_rgba(0,0,0,0.55)] border border-slate-200">
          {/* Masking Tape Strips */}
          <div className="absolute -top-3 left-10 w-16 h-6 bg-[#e6cb91]/85 -rotate-6 shadow-sm pointer-events-none" />
          <div className="absolute -top-3 right-12 w-16 h-6 bg-[#e6cb91]/85 rotate-6 shadow-sm pointer-events-none" />

          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Education <span className="text-[#e05a3a] font-serif italic font-normal">&amp; tech stack</span>
            </h2>
            <div className="w-12 h-[2px] bg-slate-900/20 mt-2" />
          </div>

          {/* Education Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7 pb-6 border-b border-slate-200">
            <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-emerald-700" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    K.S. Institute of Technology (KSIT)
                  </h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                    2025 – 2029
                  </span>
                </div>
                <p className="text-xs font-medium text-[#d95d39] mt-0.5">
                  B.E. in Computer &amp; Communication Engineering (CCE)
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  CGPA: <strong>8.52 / 10</strong> • Bengaluru • 9x Hackathon Winner &amp; Team IZANAGI Lead
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-amber-700" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    RNS (Pre-University • 11th &amp; 12th)
                  </h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                    PUC
                  </span>
                </div>
                <p className="text-xs font-medium text-[#d95d39] mt-0.5">
                  PCME — Physics, Chemistry, Mathematics &amp; Electronics
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  Completed Class 11 &amp; 12 with Electronics, building early hardware &amp; circuit foundations
                </p>
              </div>
            </div>
          </div>

          {/* Tech Stack Clean Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stackGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.label} className="p-3.5 rounded-lg bg-white border border-slate-200/80">
                  <div className="flex items-center gap-2 mb-2.5">
                    <Icon className="w-4 h-4 text-[#e05a3a]" />
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                      {group.label}
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-mono text-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Bottom Strip */}
          <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3 text-xs font-mono text-slate-600">
            <span>
              <strong className="text-slate-900">300+</strong> LeetCode Solved (Rating: <strong className="text-slate-900">1587</strong>)
            </span>
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:underline font-semibold"
              >
                LeetCode ↗
              </a>
              <a
                href="#contact"
                className="text-[#e05a3a] hover:underline font-semibold"
              >
                Connect &amp; Links →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
