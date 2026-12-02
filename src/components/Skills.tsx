import type { ComponentType } from 'react';
import { Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  programming: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 border-t border-slate-800/70 bg-[#070B16]/60"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-medium text-blue-400 tracking-wide">
            Technical Skills
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Core languages, frameworks, and tools
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Technologies I use to build responsive user interfaces, relational
            data models, and maintainable codebases.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <div
                key={category.id}
                className="group rounded-2xl border border-slate-800/90 hover:border-blue-500/40 bg-[#0B1120] p-6 transition-colors duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-slate-700/70 flex items-center justify-center">
                      <Icon
                        className="w-5 h-5 text-blue-400 group-hover:text-violet-300 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-5">
                    {category.subtitle}
                  </p>
                </div>

                <ul className="divide-y divide-slate-800/80 border-t border-slate-800/80">
                  {category.skills.map((skill, idx) => (
                    <li
                      key={skill}
                      className="py-2.5 flex items-center justify-between text-sm text-slate-200"
                    >
                      <span className="font-medium">{skill}</span>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
