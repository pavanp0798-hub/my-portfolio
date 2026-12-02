import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export default function AboutEducation() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* About Me */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-violet-400 tracking-wide">
                About Me
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Building software grounded in clarity and practical problem solving
              </h2>
            </div>

            <div className="space-y-4 text-slate-300 text-base leading-relaxed max-w-[65ch]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <span aria-hidden="true" className="text-slate-700">
                ·
              </span>
              <span>Software Development & Web Technologies</span>
            </div>
          </div>

          {/* Education Card */}
          <div
            id="education"
            className="lg:col-span-5 rounded-2xl border border-slate-800/90 bg-[#0B1120] p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-blue-400">Education</p>
                <h3 className="font-display text-xl font-semibold text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="text-sm text-slate-300">
                  {EDUCATION.institution}, Bengaluru
                </p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                <GraduationCap
                  className="w-5 h-5 text-blue-400"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-slate-800/80">
              <div>
                <p className="text-xs text-slate-400">Expected Graduation</p>
                <p className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
                  {EDUCATION.expectedGraduation}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">CGPA</p>
                <p className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
                  {EDUCATION.cgpa}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-800/80 space-y-2.5">
              <p className="text-xs font-medium text-slate-400">
                Core Areas of Study
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                {EDUCATION.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-violet-400 font-mono text-xs"
                    >
                      /
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
