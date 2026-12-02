import { Download, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0B1120] via-[#0E162B] to-[#131129] p-8 sm:p-10 lg:p-12">
          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-400">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Download my resume
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Get a concise overview of my education at REVA University,
                technical skill set, web development projects, and completed
                certifications in PDF format.
              </p>

              <p className="text-xs font-mono text-slate-400 pt-1">
                Pavan_Kumar_Reddy_C_Resume.pdf · Ready for download
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={PROFILE.resumePath}
                download="Pavan_Kumar_Reddy_C_Resume.pdf"
                onClick={(e) => {
                  e.preventDefault();
                  downloadResumePdf();
                }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
