import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { 
  Briefcase, 
  Play, 
  ExternalLink, 
  CheckCircle2, 
  Layers, 
  Film, 
  Trophy, 
  BookOpen, 
  Code, 
  ArrowUpRight 
} from 'lucide-react';

interface ProjectsSectionProps {
  onOpenDemo: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenDemo }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'web' | 'entertainment' | 'academic'>('all');

  const getIcon = (demoType: Project['demoType']) => {
    switch (demoType) {
      case 'movie-ticket':
        return <Film className="w-5 h-5" />;
      case 'ipl-ticket':
        return <Trophy className="w-5 h-5" />;
      case 'assignment-submission':
        return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <section id="projects" className="py-16 md:py-24 border-t border-slate-800/80 bg-slate-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            Portfolio Highlights
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured Projects
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Real-world web applications designed with responsive frontends, interactive state management, and robust relational data storage.
          </p>
        </div>

        {/* Project Showcase Cards */}
        <div className="space-y-12">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className="rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-slate-700/80 shadow-xl overflow-hidden transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 items-center">
                
                {/* Left Column: Project Overview */}
                <div className="lg:col-span-7 space-y-5 text-left">
                  
                  {/* Category & Badge */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="p-2 rounded-xl bg-slate-800 text-blue-400 border border-slate-700/60">
                      {getIcon(project.demoType)}
                    </span>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold">
                      {project.category}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      Project #{index + 1}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-slate-400 mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Problem & Solution Mini Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                      <span className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider block">
                        Challenge
                      </span>
                      <p className="text-xs text-slate-400">
                        {project.problemStatement}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                      <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
                        Solution Built
                      </span>
                      <p className="text-xs text-slate-400">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                      Technologies & Tools
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map(tech => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs font-mono text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onOpenDemo(project)}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-blue-600/30 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>Launch Interactive Demo</span>
                    </button>

                    <button
                      onClick={() => onOpenDemo(project)}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                    >
                      <span>Explore Sandbox</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                </div>

                {/* Right Column: Visual Feature Matrix & Key Highlights */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-slate-950/70 p-6 rounded-2xl border border-slate-800/90 text-left">
                  
                  {/* Stats Strip */}
                  <div className="grid grid-cols-3 gap-2 pb-4 border-b border-slate-800/80">
                    {project.stats.map(s => (
                      <div key={s.label} className="space-y-0.5">
                        <span className="text-xs sm:text-sm font-bold font-mono text-white block">
                          {s.value}
                        </span>
                        <span className="text-[10px] text-slate-400 block truncate">
                          {s.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Key Features Checklist */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Core Implementation Features
                    </h4>
                    
                    <ul className="space-y-2.5 text-xs text-slate-300">
                      {project.keyFeatures.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Demo Teaser Card */}
                  <div 
                    onClick={() => onOpenDemo(project)}
                    className="p-3.5 rounded-xl bg-blue-950/20 border border-blue-500/30 hover:border-blue-400 flex items-center justify-between transition-all cursor-pointer group"
                  >
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold text-blue-300 group-hover:text-blue-200 block">
                        Interactive Live Preview Available
                      </span>
                      <span className="text-[11px] text-slate-400 block">
                        Click to test seating, tickets, or submissions
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-blue-600/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Play className="w-3.5 h-3.5 fill-current" />
                    </div>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
