import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, Project } from '../data/portfolioData';
import { ExternalLink, Play } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'Full Stack', 'Backend', 'Cloud', 'AI / ML'];

  const filteredProjects = filterCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filterCategory);

  return (
    <section id="projects" className="py-10 relative">
      <div className="w-full px-3 sm:px-6 lg:px-8">
        
        {/* Header matching Parth's "Projects pinned up" */}
        <div className="max-w-5xl mx-auto mb-8 flex items-end justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Projects <span className="font-serif italic font-normal text-orange-300">pinned up</span>
            </h2>
            <div className="w-10 h-[2px] bg-white/80 mt-2" />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                  filterCategory === cat
                    ? 'bg-white text-slate-900 font-semibold shadow-md'
                    : 'text-white/75 bg-white/[0.06] hover:bg-white/[0.14] border border-white/15'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Pinned White Index Cards Grid (Swipeable on Phone, 3-col on Laptop) */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-4 sm:gap-6 pb-3 sm:pb-0 scrollbar-none">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`w-[82vw] max-w-[330px] sm:w-full sm:max-w-none flex-shrink-0 snap-center relative pt-2 ${
                idx % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'
              } hover:rotate-0 transition-transform duration-300`}
            >
              {/* Red/Orange Pushpin */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-orange-400 to-red-600 border border-white/70 shadow-md" />

              <div
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer h-full p-3.5 rounded-xl bg-[#faf9f5] text-slate-900 border border-stone-200 shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.65)] transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Cover Image */}
                  <div className="relative overflow-hidden rounded-lg w-full aspect-[16/9] bg-slate-950 border border-stone-200 mb-3">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  {/* Title & Category */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug group-hover:text-[#d95d39] transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Coral Status / Award Line */}
                  <p className="text-xs font-medium text-[#e05a3a] mt-0.5">
                    {project.status} • {project.category}
                  </p>

                  {/* Short Description */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mt-1.5">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Bottom Action Icons */}
                <div className="mt-3 pt-2.5 border-t border-stone-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-md bg-stone-100 hover:bg-stone-200 text-slate-700 transition-colors"
                      title="GitHub Repository"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-1.5 rounded-md bg-stone-100 hover:bg-stone-200 text-slate-700 transition-colors"
                      title="Live Demo / Link"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    {project.demoVideoUrl && (
                      <a
                        href={project.demoVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-md bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                        title="Demo Video"
                      >
                        <Play className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <span className="text-[11px] font-mono font-semibold text-slate-500 group-hover:text-slate-900 transition-colors">
                    Inspect →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Interactive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
