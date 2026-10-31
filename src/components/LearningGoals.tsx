import React from 'react';
import { LEARNING_GOALS } from '../data/portfolioData';
import { 
  BookOpen, 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  Compass, 
  TrendingUp, 
  ArrowRight,
  Code2
} from 'lucide-react';

export const LearningGoals: React.FC = () => {
  return (
    <section id="learning" className="py-16 md:py-24 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            Continuous Growth
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Learning Goals & Roadmap
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            "Need to learn web-development & software, JavaScript." Deepening core proficiency into production-grade systems engineering.
          </p>
        </div>

        {/* Learning Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEARNING_GOALS.map((goal) => (
            <div
              key={goal.id}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 transition-all text-left flex flex-col justify-between space-y-6 shadow-lg"
            >
              <div className="space-y-4">
                
                {/* Header with Category & Status */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                    {goal.category}
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{goal.status}</span>
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {goal.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                    {goal.description}
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Curriculum Progress</span>
                    <span className="text-blue-400 font-semibold">{goal.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 rounded-full transition-all duration-500"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                </div>

                {/* Milestones Checklist */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                    Key Milestones
                  </span>
                  <div className="space-y-2">
                    {goal.milestones.map((m, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                        {m.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                        <span className={m.completed ? 'text-slate-200' : 'text-slate-500'}>
                          {m.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Bottom Tags */}
              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                {goal.keyTopics.map((topic) => (
                  <span
                    key={topic}
                    className="text-[10px] px-2 py-0.5 rounded bg-slate-800/70 text-slate-400 font-mono"
                  >
                    #{topic}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Motivational Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-900/30 via-slate-900 to-indigo-900/30 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              Eager to learn on high-impact engineering teams
            </h4>
            <p className="text-xs sm:text-sm text-slate-400">
              I love picking up new libraries, studying documentation, and shipping working features rapidly.
            </p>
          </div>

          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shrink-0 cursor-pointer shadow-md"
          >
            Discuss Opportunities
          </a>
        </div>

      </div>
    </section>
  );
};
