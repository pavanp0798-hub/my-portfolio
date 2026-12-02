import { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS, PROFILE, type ProjectItem } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

type FilterType = 'All' | 'Web Apps' | 'Database & Systems';

const FILTERS: FilterType[] = ['All', 'Web Apps', 'Database & Systems'];

function ProjectImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B1120] via-[#101A36] to-[#17122D] p-6 text-center">
        <FolderGit2 className="w-8 h-8 text-blue-400" aria-hidden="true" />
        <p className="font-display text-sm font-semibold text-slate-200">
          {title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-t border-slate-800/70"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-violet-400 tracking-wide">
              Projects
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Selected web applications & systems
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Practical applications built to strengthen front-end architecture,
              state handling, and relational database design.
            </p>
          </div>

          {/* Functional interactive filter bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B1120] border border-slate-800/90 self-start md:self-auto"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl border border-slate-800/90 hover:border-blue-500/50 bg-[#0B1120] overflow-hidden transition-colors duration-200 flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#070B16] border-b border-slate-800/80">
                <ProjectImage
                  src={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-blue-400">
                    {project.category}
                  </p>

                  <h3 className="font-display text-xl font-semibold text-white group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800/80">
                  {/* Unboxed technology list with typographic separators */}
                  <p className="text-xs font-mono text-slate-400">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-slate-800/90 hover:bg-blue-600 border border-slate-700/80 hover:border-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {project.repositoryUrl ? (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        Source Code
                      </a>
                    ) : (
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-400 hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        Link placeholder · GitHub Profile
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
