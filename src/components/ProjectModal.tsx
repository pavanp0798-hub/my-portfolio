import { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, X } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0B1120] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#050811]/85 border border-slate-700 text-slate-200 hover:text-white hover:border-slate-500 transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-[#070B16] border-b border-slate-800/80">
          {!imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B1120] to-[#151B33] p-6 text-center">
              <FolderGit2 className="w-8 h-8 text-blue-400" aria-hidden="true" />
              <p className="font-display text-base font-semibold text-white">
                {project.title}
              </p>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-violet-400">
              {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold text-white"
            >
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-slate-800/80">
            <h4 className="text-xs font-semibold text-slate-400">
              Key Implementation Highlights
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="text-blue-400 font-mono text-xs mt-0.5"
                  >
                    /
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-800/80">
            <h4 className="text-xs font-semibold text-slate-400">
              Technologies Used
            </h4>
            <p className="text-sm font-medium text-slate-200">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              {project.repositoryUrl
                ? 'Source repository available on GitHub.'
                : 'Project repository link placeholder — visit GitHub profile for updates.'}
            </p>

            <div className="flex items-center gap-3">
              <a
                href={project.repositoryUrl ?? PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {project.repositoryUrl ? 'View Repository' : 'GitHub Profile'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
