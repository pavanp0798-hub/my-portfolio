import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  ArrowRight, 
  Terminal, 
  Mail, 
  Play, 
  Sparkles, 
  CheckCircle2, 
  FolderGit2,
  Cpu
} from 'lucide-react';
import { Github } from './Icons';

interface HeroProps {
  onExploreProjects: () => void;
  onExploreDemo: () => void;
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onExploreProjects, 
  onExploreDemo, 
  onContactClick 
}) => {
  return (
    <section id="hero" className="relative overflow-hidden pt-12 pb-20 md:py-24">
      {/* Decorative background glow spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 md:w-[600px] h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Text & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-medium text-emerald-400">Available for Opportunities</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">B.Tech CSE</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-300">
                {PERSONAL_INFO.role}
              </p>
            </div>

            {/* Subhead / Pitch directly from README */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              Interested in <span className="text-slate-200 font-medium">Software Development</span> and <span className="text-slate-200 font-medium">Web Technologies</span>. Passionate about learning new technologies and building real-world projects that solve everyday challenges.
            </p>

            {/* Key Skill Highlights Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['C', 'Python', 'JavaScript', 'HTML & CSS', 'MySQL', 'Supabase', 'Git & GitHub'].map((tech) => (
                <span 
                  key={tech} 
                  className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 flex items-center gap-1.5"
                >
                  <Cpu className="w-3 h-3 text-blue-400" />
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={onExploreProjects}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 cursor-pointer"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreDemo}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800/90 text-slate-200 border border-slate-700/80 hover:border-slate-600 font-medium text-sm transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                <span>Try Live Demos</span>
              </button>

              <button
                onClick={onContactClick}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 text-sm font-medium transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-blue-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-lg">
              <div className="space-y-0.5">
                <div className="text-2xl font-bold text-white font-mono">3+</div>
                <div className="text-xs text-slate-400">Featured Projects</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-2xl font-bold text-blue-400 font-mono">10+</div>
                <div className="text-xs text-slate-400">Core Technologies</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-2xl font-bold text-emerald-400 font-mono">100%</div>
                <div className="text-xs text-slate-400">Committed to Growth</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Code Terminal Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl shadow-blue-950/40 overflow-hidden font-mono text-left">
              {/* Window Titlebar */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="text-xs text-slate-400 ml-2 font-mono">developer_profile.ts</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>bash</span>
                </div>
              </div>

              {/* Code Snippet Body */}
              <div className="p-5 text-xs sm:text-sm space-y-2.5 overflow-x-auto text-slate-300">
                <div>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-blue-300">softwareEngineer</span>{' '}
                  <span className="text-slate-400">=</span> {'{'}
                </div>
                
                <div className="pl-4">
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-300">"{PERSONAL_INFO.name}"</span>,
                </div>

                <div className="pl-4">
                  <span className="text-slate-400">education:</span>{' '}
                  <span className="text-emerald-300">"B.Tech Computer Science & Engg"</span>,
                </div>

                <div className="pl-4">
                  <span className="text-slate-400">focusAreas:</span> [
                  <div className="pl-4 space-y-0.5">
                    <span className="text-amber-300">"Web Technologies"</span>,{' '}
                    <span className="text-amber-300">"Software Development"</span>,{' '}
                    <span className="text-amber-300">"Database Systems"</span>
                  </div>
                  <span className="text-slate-400">]</span>,
                </div>

                <div className="pl-4">
                  <span className="text-slate-400">coreSkills:</span> {'{'}
                  <div className="pl-4 space-y-0.5 text-xs">
                    <div><span className="text-slate-400">languages:</span> [<span className="text-cyan-300">"C"</span>, <span className="text-cyan-300">"Python"</span>, <span className="text-cyan-300">"JavaScript"</span>],</div>
                    <div><span className="text-slate-400">frontend:</span> [<span className="text-cyan-300">"HTML5"</span>, <span className="text-cyan-300">"CSS3"</span>, <span className="text-cyan-300">"React"</span>],</div>
                    <div><span className="text-slate-400">databases:</span> [<span className="text-cyan-300">"MySQL"</span>, <span className="text-cyan-300">"SQL"</span>, <span className="text-cyan-300">"Supabase"</span>],</div>
                    <div><span className="text-slate-400">tools:</span> [<span className="text-cyan-300">"VS Code"</span>, <span className="text-cyan-300">"Git"</span>, <span className="text-cyan-300">"GitHub"</span>]</div>
                  </div>
                  <span className="text-slate-400">{'}'}</span>,
                </div>

                <div className="pl-4">
                  <span className="text-slate-400">activeProjects:</span> [
                  <div className="pl-4 text-xs text-amber-200">
                    "Movie Ticket Booking", "IPL Ticket Booking", "Online Assignment Submission"
                  </div>
                  <span className="text-slate-400">]</span>,
                </div>

                <div className="pl-4">
                  <span className="text-slate-400">status:</span>{' '}
                  <span className="text-emerald-400">"Ready to build real-world software!"</span>
                </div>

                <div>{'};'}</div>

                {/* Simulated interactive console log */}
                <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Engine Initialized: Ready</span>
                  </div>
                  <a
                    href={PERSONAL_INFO.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <FolderGit2 className="w-3 h-3 text-blue-400" />
                    <span>pavanp0798-hub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
