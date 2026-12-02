import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  const summaryItems = [
    { label: 'Institution', value: PROFILE.university },
    { label: 'Degree', value: 'B.Tech CSE' },
    { label: 'Graduation', value: PROFILE.graduationYear },
    { label: 'Current CGPA', value: PROFILE.cgpa },
  ];

  return (
    <section
      id="home"
      className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 overflow-hidden"
    >
      {/* Subtle architectural ambient glow in navy/blue/violet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[520px] h-[360px] rounded-full bg-blue-600/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-1/6 w-[420px] h-[320px] rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic hierarchy & primary actions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center py-2"
          >
            <p className="text-sm font-medium text-blue-400 tracking-wide mb-4">
              {PROFILE.role}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] mb-5">
              {PROFILE.name}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[60ch] mb-8">
              {PROFILE.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Pavan_Kumar_Reddy_C_Resume.pdf"
                onClick={(e) => {
                  e.preventDefault();
                  downloadResumePdf();
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-slate-100 bg-[#0B1120] hover:bg-slate-800/80 border border-slate-700/80 hover:border-blue-500/60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[380px] rounded-2xl overflow-hidden border border-slate-800/90 bg-[#0B1120]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitImage}
                  alt="Portrait of Pavan Kumar Reddy C, Computer Science Engineering student"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1120] via-[#101933] to-[#17122B] p-8 text-center">
                  <div className="w-20 h-20 rounded-full border border-blue-500/40 bg-blue-500/10 flex items-center justify-center">
                    <User className="w-9 h-9 text-blue-300" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {PROFILE.university} · {PROFILE.location}
                  </p>
                </div>
              )}

              {/* Subtle bottom gradient scrim for clean visual integration */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050811]/80 via-[#050811]/25 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-300">
                <span>{PROFILE.location}</span>
                <span className="font-mono tabular-nums text-blue-300">
                  CSE · {PROFILE.graduationYear}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width key academic summary row below hero split */}
        <div className="mt-10 pt-8 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {summaryItems.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-slate-400">{item.label}</p>
              <p className="font-display text-base sm:text-lg font-semibold text-slate-100 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
