import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-slate-100">
            {PROFILE.name}
          </p>
          <p className="text-xs text-slate-400">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
          <a href="#about" className="hover:text-slate-100 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-slate-100 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-slate-100 transition-colors">
            Projects
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-100 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-100 transition-colors"
          >
            LinkedIn
          </a>
          <span className="text-slate-500">
            © {year} {PROFILE.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
