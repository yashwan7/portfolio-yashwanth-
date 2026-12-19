import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitBranch, Star, Users, BookMarked, ExternalLink, Activity, Grid3X3 } from 'lucide-react';

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}

export const GitHubStats: React.FC = () => {
  const username = 'yashwan7';
  const [viewMode, setViewMode] = useState<'heatmap' | 'activity'>('heatmap');
  const [profile, setProfile] = useState({
    publicRepos: 18,
    followers: 24,
    totalStars: 12,
  });
  const [repos, setRepos] = useState<GitHubRepo[]>([
    {
      id: 1,
      name: 'REsq-mesh',
      description: 'Offline-first Edge AI tactical clinical triage & self-healing ESP-NOW mesh telemetry.',
      html_url: 'https://github.com/yashwan7/REsq-mesh',
      language: 'C++',
      stargazers_count: 5,
      forks_count: 1,
    },
    {
      id: 2,
      name: 'Carbon-Mesh',
      description: 'AI-powered carbon footprint tracking & reduction platform with TinyML and hash-chained ledger.',
      html_url: 'https://github.com/yashwan7/Carbon-Mesh',
      language: 'Python',
      stargazers_count: 4,
      forks_count: 1,
    },
    {
      id: 3,
      name: 'cloud-native-api-gateway',
      description: 'Spring Cloud Gateway microservices platform with Redis rate limiting and Kubernetes observability.',
      html_url: 'https://github.com/yashwan7/cloud-native-api-gateway',
      language: 'Java',
      stargazers_count: 3,
      forks_count: 0,
    },
    {
      id: 4,
      name: 'OrthoTwin',
      description: 'AI patient-specific 3D bone reconstruction & surgical planning from CT scans.',
      html_url: 'https://github.com/yashwan7/OrthoTwin',
      language: 'Python',
      stargazers_count: 3,
      forks_count: 0,
    },
  ]);

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
        ]);

        if (userRes.ok && reposRes.ok) {
          const userData = await userRes.json();
          const reposData: GitHubRepo[] = await reposRes.json();

          const stars = reposData.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
          setProfile({
            publicRepos: userData.public_repos ?? 18,
            followers: userData.followers ?? 24,
            totalStars: stars,
          });

          const topRepos = reposData
            .filter((r) => !r.name.startsWith('.'))
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
            .slice(0, 4);

          if (topRepos.length > 0) {
            setRepos(topRepos);
          }
        }
      } catch {
        // Fallback to pre-populated profile & repos
      }
    };

    fetchGitHub();
  }, []);

  return (
    <section className="py-8 relative">
      <div className="w-full sm:px-8 px-4">
        
        {/* Header & Mode Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mb-4 flex items-center justify-between flex-wrap gap-3"
        >
          <h2 className="text-lg sm:text-xl opacity-75 font-serif font-medium text-white flex items-center gap-2">
            <span>GitHub Contributions</span>
            <span className="text-sky-400">●</span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-300 font-mono text-sm transition-colors inline-flex items-center gap-1 text-slate-300"
            >
              @{username}
              <ExternalLink className="w-3 h-3" />
            </a>
          </h2>

          {/* Graph Toggle */}
          <div className="flex items-center gap-1.5 bg-[#0a1120] p-1 rounded-lg border border-sky-500/20">
            <button
              onClick={() => setViewMode('heatmap')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono flex items-center gap-1.5 transition-all ${
                viewMode === 'heatmap'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid3X3 className="w-3 h-3" />
              <span>Contribution Grid</span>
            </button>
            <button
              onClick={() => setViewMode('activity')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono flex items-center gap-1.5 transition-all ${
                viewMode === 'activity'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Activity className="w-3 h-3" />
              <span>Activity Curve</span>
            </button>
          </div>
        </motion.div>

        {/* Live Metric Strip */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#090f1d]/90 border border-sky-500/15 flex items-center gap-3">
            <BookMarked className="w-4 h-4 text-sky-400 flex-shrink-0" />
            <div>
              <div className="text-sm sm:text-base font-bold text-white font-mono">{profile.publicRepos}+</div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Repositories</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#090f1d]/90 border border-sky-500/15 flex items-center gap-3">
            <Star className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <div>
              <div className="text-sm sm:text-base font-bold text-white font-mono">{profile.totalStars}</div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Stars Earned</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#090f1d]/90 border border-sky-500/15 flex items-center gap-3">
            <Users className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <div>
              <div className="text-sm sm:text-base font-bold text-white font-mono">{profile.followers}</div>
              <div className="text-[10px] font-mono text-slate-400 uppercase">Followers</div>
            </div>
          </div>
        </div>

        {/* GitHub Graph Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-4 rounded-xl bg-[#070c17]/95 border border-sky-500/20 overflow-hidden flex flex-col items-center justify-center shadow-lg mb-4"
        >
          <div className="w-full overflow-x-auto py-2 flex justify-center scrollbar-thin">
            {viewMode === 'heatmap' ? (
              <img
                src={`https://ghchart.rshah.org/38bdf8/${username}`}
                alt={`${username}'s GitHub Contributions`}
                className="w-full max-w-4xl min-w-[650px] h-auto rounded filter drop-shadow-md"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://github-readme-activity-graph.vercel.app/graph?username=${username}&bg_color=070c17&color=38bdf8&line=38bdf8&point=ffffff&area=true&hide_border=true`;
                }}
              />
            ) : (
              <img
                src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&bg_color=070c17&color=38bdf8&line=38bdf8&point=ffffff&area=true&hide_border=true`}
                alt={`${username}'s GitHub Activity Graph`}
                className="w-full max-w-4xl min-w-[620px] h-auto rounded"
                loading="lazy"
              />
            )}
          </div>
        </motion.div>

        {/* Highlighted Repositories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#090f1d]/85 border border-white/10 hover:border-sky-400/40 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-sky-300 group-hover:text-white transition-colors truncate">
                    {repo.name}
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-sky-300 flex-shrink-0" />
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                  {repo.description || 'Open-source engineering & systems repository.'}
                </p>
              </div>

              <div className="flex items-center gap-3 mt-2.5 pt-2 border-t border-white/5 text-[10px] font-mono text-slate-400">
                {repo.language && (
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    {repo.language}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3 text-amber-400" />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitBranch className="w-3 h-3 text-slate-400" />
                  {repo.forks_count}
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GitHubStats;
