import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-16 sm:py-20 border-t border-slate-800/70 bg-[#070B16]/60"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-medium text-blue-400 tracking-wide">
            Certifications
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Verified coursework & foundation training
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, index) => (
            <div
              key={cert.id}
              className="rounded-2xl border border-slate-800/90 hover:border-violet-500/40 bg-[#0B1120] p-6 transition-colors duration-150 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                    <Award
                      className="w-5 h-5 text-violet-400"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-blue-400">
                    {cert.issuer}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {cert.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed pt-4 border-t border-slate-800/80">
                {cert.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
