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
  const [showRepos, setShowRepos] = useState(false);
  const [totalContributions, setTotalContributions] = useState<number>(953);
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
        const [userRes, reposRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`),
        ]);

        if (contribRes.ok) {
          const contribData = await contribRes.json();
          if (typeof contribData?.total?.lastYear === 'number') {
            setTotalContributions(contribData.total.lastYear);
          }
        }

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
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2 }}
      className="relative mt-6 rotate-[0.4deg] hover:rotate-0 transition-transform duration-300"
    >
      {/* Translucent Masking Tape Strips */}
      <div className="absolute -top-3 left-10 z-20 w-16 h-6 bg-[#e6cb91]/80 -rotate-6 shadow-sm pointer-events-none" />
      <div className="absolute -top-3 right-12 z-20 w-16 h-6 bg-[#e6cb91]/80 rotate-6 shadow-sm pointer-events-none" />

      {/* White Taped Paper Card */}
      <div className="rounded-xl bg-[#f8fafc] text-slate-900 p-4 sm:p-5 shadow-[0_22px_50px_rgba(0,0,0,0.55)] border border-slate-200">
        {/* Card Header */}
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-slate-800">
              <strong className="font-bold text-slate-950">{totalContributions}</strong> contributions in the last year
            </span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              @{username}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setViewMode('heatmap')}
              className={`px-2 py-0.5 rounded text-[10px] font-mono inline-flex items-center gap-1 transition-all ${
                viewMode === 'heatmap'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              <Grid3X3 className="w-3 h-3" />
              <span>Grid</span>
            </button>
            <button
              onClick={() => setViewMode('activity')}
              className={`px-2 py-0.5 rounded text-[10px] font-mono inline-flex items-center gap-1 transition-all ${
                viewMode === 'activity'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              <Activity className="w-3 h-3" />
              <span>Curve</span>
            </button>
          </div>
        </div>

        {/* Contribution Graph */}
        <div className="w-full overflow-x-auto py-1 flex justify-center">
          {viewMode === 'heatmap' ? (
            <img
              src={`https://ghchart.rshah.org/22c55e/${username}`}
              alt={`${username}'s GitHub Contributions`}
              className="w-full max-w-5xl min-w-[600px] h-auto"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=github-light&hide_border=true`;
              }}
            />
          ) : (
            <img
              src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&bg_color=f8fafc&color=16a34a&line=16a34a&point=0f172a&area=true&hide_border=true`}
              alt={`${username}'s GitHub Activity Curve`}
              className="w-full max-w-5xl min-w-[600px] h-auto rounded"
              loading="lazy"
            />
          )}
        </div>

        {/* Bottom Stats & Repo Toggle Bar */}
        <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-between flex-wrap gap-2 text-[11px] font-mono text-slate-600">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1">
              <BookMarked className="w-3.5 h-3.5 text-sky-600" />
              <strong className="text-slate-900">{profile.publicRepos}+</strong> repos
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-500" />
              <strong className="text-slate-900">{profile.totalStars}</strong> stars
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-emerald-600" />
              <strong className="text-slate-900">{profile.followers}</strong> followers
            </span>
          </div>

          <button
            onClick={() => setShowRepos((prev) => !prev)}
            className="text-[11px] font-mono font-semibold text-sky-700 hover:text-sky-900 underline"
          >
            {showRepos ? 'Hide Top Repos ↑' : 'View Top Repos ↓'}
          </button>
        </div>

        {/* Expandable Top Repositories */}
        {showRepos && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3 pt-3 border-t border-slate-200">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-white border border-slate-200 hover:border-sky-400 transition-all group flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-mono font-bold text-sky-700 group-hover:text-sky-900 truncate">
                      {repo.name}
                    </span>
                    <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-sky-600 flex-shrink-0" />
                  </div>
                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {repo.description || 'Open-source engineering & systems repository.'}
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-2 pt-1.5 border-t border-slate-100 text-[10px] font-mono text-slate-500">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-sky-500" />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-500" />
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
        )}
      </div>
    </motion.div>
  );
};

export default GitHubStats;
