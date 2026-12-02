import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  GraduationCap, 
  Lightbulb, 
  Code, 
  Target, 
  Rocket, 
  Check, 
  BookMarked,
  Brain,
  ShieldCheck
} from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-t border-slate-800/80 bg-slate-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            Background & Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            About Me
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Engineering solid computer science foundations into interactive, reliable web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Narrative & Values */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p className="bg-slate-900/50 p-4 rounded-xl border border-slate-800/80">
                <span className="font-semibold text-white">B.Tech Computer Science Engineering Student</span>, interested in Software Development and Web Technologies. Passionate about learning new technologies and building real-world projects.
              </p>
              
              <p className="text-slate-400 text-sm sm:text-base">
                My journey began with mastering low-level programming concepts in <strong className="text-slate-200">C</strong>, understanding memory layout and data structures. As I expanded into <strong className="text-slate-200">Python</strong> and modern <strong className="text-slate-200">JavaScript</strong>, I discovered the creative thrill of building software that users can interact with directly in their browsers.
              </p>

              <p className="text-slate-400 text-sm sm:text-base">
                Whether designing a high-load ticketing layout for IPL cricket matches, architecting an intuitive seat picker for cinemas, or structuring an academic assignment portal, I emphasize clean logic, structured databases (<strong className="text-slate-200">MySQL & Supabase</strong>), and responsive interfaces.
              </p>
            </div>

            {/* Core Values Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left space-y-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                  <Brain className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">Strong Fundamentals</h4>
                <p className="text-xs text-slate-400">Deep respect for algorithms, data structures, and memory safety learned through C and Python.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left space-y-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Rocket className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">Hands-on Builder</h4>
                <p className="text-xs text-slate-400">Turning theoretical concepts directly into usable, interactive web tools and systems.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left space-y-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-semibold text-white">Curious Mindset</h4>
                <p className="text-xs text-slate-400">Constant learner dedicated to expanding knowledge in modern JS and scalable backend design.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Education & Academic Overview */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="p-6 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 shadow-xl space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {PERSONAL_INFO.education.degree}
                  </h3>
                  <p className="text-sm text-blue-400 font-medium">
                    {PERSONAL_INFO.education.major}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Core Engineering Coursework
                </h4>
                
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {[
                    'Data Structures & Algorithm Design',
                    'Object-Oriented Programming (C++ / Python)',
                    'Database Management Systems (DBMS / SQL)',
                    'Web Technologies & Application Development',
                    'Operating Systems & System Fundamentals',
                    'Software Engineering Methodologies'
                  ].map((course, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-xs sm:text-sm">{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-800/40 text-xs text-blue-200 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>
                    Actively seeking software developer internships, junior frontend/fullstack roles, and real-world project collaborations.
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
