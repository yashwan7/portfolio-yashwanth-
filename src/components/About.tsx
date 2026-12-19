import React from 'react';
import { motion } from 'framer-motion';
import { Server, Cloud, Cpu, GraduationCap, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const focusAreas = [
    {
      title: 'Backend Engineering',
      icon: Server,
      color: 'text-ice-400 border-ice-500/20 bg-ice-500/5',
      description: 'Designing resilient microservices, high-throughput REST APIs, Redis rate limiters, and distributed databases.',
    },
    {
      title: 'Cloud Computing & Native Infra',
      icon: Cloud,
      color: 'text-copper-400 border-copper-500/20 bg-copper-500/5',
      description: 'Containerized orchestration with Docker & Kubernetes, CI/CD automated deployments, API Gateways, and cloud infra.',
    },
    {
      title: 'Edge AI, TinyML & RAG',
      icon: Cpu,
      color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
      description: 'Deploying INT8-quantized TinyML models on NXP Cortex-M33 & ESP32 hardware alongside local LLMs (Ollama/Qwen), LangChain & ChromaDB RAG.',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading - Lakshya style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-left max-w-3xl mb-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-ice-400 animate-pulse" />
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              About Me
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight font-normal">
            Engineered for Performance & Scale
          </h2>
        </motion.div>

        {/* Education & Focus Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {focusAreas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 border ${area.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{area.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{area.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center gap-2 text-[11px] font-mono text-slate-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Production Ready</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Education Cards (KSIT CCE 2025-2029 & RNS ECE) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* KSIT */}
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-sky-500/20 hover:border-sky-400/40 transition-all flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-5 h-5 text-sky-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h4 className="text-sm sm:text-base font-bold text-white">KS Institute of Technology (KSIT)</h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/25">
                  2025 – 2029
                </span>
              </div>
              <p className="text-xs font-mono text-slate-300 mt-1">
                B.E. Computer &amp; Communication Engineering (CCE)
              </p>
              <p className="text-[11px] text-slate-400 mt-1.5">
                CGPA: 8.52/10 • Bengaluru • 9x Hackathon Winner &amp; Team IZANAGI Lead
              </p>
            </div>
          </div>

          {/* RNS */}
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/20 transition-all flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white">RNS (ECE Background)</h4>
                <p className="text-xs font-mono text-slate-300 mt-1">
                  Electronics &amp; Communication Engineering (ECE)
                </p>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  Hardware foundations in embedded systems, circuits &amp; communication
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Connect Banner */}
        <div className="mt-5 flex items-center justify-end">
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 hover:border-sky-400/40 text-xs font-mono text-slate-200 transition-all hover:bg-white/10"
          >
            Connect &amp; Links →
          </a>
        </div>

      </div>
    </section>
  );
};

export default About;
