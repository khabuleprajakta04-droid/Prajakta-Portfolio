import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Github, Link2 } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  projectLinks: Record<string, string>;
  onConfigureGithubLink: (project: ProjectItem) => void;
  onPreviewProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  projectLinks,
  onConfigureGithubLink,
  onPreviewProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterCategory === activeFilter);

  return (
    <section
      id="projects"
      className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
              Featured Projects
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#697586] dark:text-slate-400">
              Selected projects spanning computer vision, agentic AI, large-scale data analytics, and web development.
            </p>
          </div>

          {/* Interactive category filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F5F7FA] p-1 dark:bg-slate-800/80"
          >
            {PROJECT_FILTERS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(category)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors duration-150 ${
                    isSelected
                      ? 'bg-white text-[#142238] shadow-sm dark:bg-[#142238] dark:text-white'
                      : 'text-[#697586] hover:text-[#142238] dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const effectiveGithubUrl = projectLinks[project.id] || project.githubUrl;
            const imageFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C4E2] hover:shadow-[0_12px_30px_rgba(20,34,56,0.08)] dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700"
              >
                <button
                  type="button"
                  onClick={() => onPreviewProject(project)}
                  aria-label={`Preview ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#142238] text-left cursor-pointer"
                >
                  {!imageFailed ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#142238] to-[#1d304e] px-6 text-center">
                      <Code2 className="h-8 w-8 text-[#A9C4E2]" aria-hidden="true" />
                      <p className="font-display mt-3 text-sm font-medium text-white">
                        {project.title}
                      </p>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-[12px] font-medium text-[#5277A5] dark:text-[#A9C4E2]">
                    <span className="font-mono tabular-nums">{project.index}</span>
                    <span className="text-[#CBD5E1] dark:text-slate-600" aria-hidden="true">
                      /
                    </span>
                    <span>{project.shortCategory}</span>
                  </div>

                  <h3 className="font-display mt-2 text-[18.5px] font-semibold leading-[1.3] text-[#142238] dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.68] text-[#697586] dark:text-slate-400">
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mt-4 border-t border-[#F1F5F9] pt-3 dark:border-slate-800">
                      <p className="text-[12px] font-medium text-[#263445] dark:text-slate-200">
                        Featured Competitions
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#697586] dark:text-slate-400">
                        {project.highlights.join(' · ')}
                      </p>
                    </div>
                  )}

                  <p className="mt-5 text-[12.5px] font-medium text-[#263445] dark:text-slate-300">
                    {project.techStack.join(' · ')}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-[#F1F5F9] pt-5 dark:border-slate-800">
                    {effectiveGithubUrl ? (
                      <>
                        <a
                          href={effectiveGithubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#142238] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] whitespace-nowrap"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onConfigureGithubLink(project)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-2 text-[12px] font-medium text-[#697586] transition-colors hover:border-[#A9C4E2] hover:text-[#142238] dark:border-slate-700 dark:text-slate-400 dark:hover:text-white cursor-pointer whitespace-nowrap"
                        >
                          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Edit URL</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onConfigureGithubLink(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#5277A5]/40 bg-[#F5F7FA] px-4 py-2 text-[13px] font-medium text-[#142238] transition-colors hover:border-[#5277A5] hover:bg-white dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:hover:border-[#A9C4E2]/60 cursor-pointer whitespace-nowrap"
                      >
                        <Github className="h-4 w-4 text-[#5277A5] dark:text-[#A9C4E2]" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onPreviewProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-[13px] font-medium text-[#263445] transition-colors hover:border-[#A9C4E2] hover:text-[#142238] dark:border-slate-700 dark:text-slate-300 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      <span>Details</span>
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-[13px] font-medium text-[#263445] transition-colors hover:border-[#5277A5] hover:text-[#142238] dark:border-slate-700 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-[13px] text-[#697586] dark:text-slate-400">
          Each project card has its own independent GitHub repository link slot. Select{' '}
          <span className="font-medium text-[#263445] dark:text-slate-200">View on GitHub</span> to add a unique repository URL directly or configure it in{' '}
          <code className="font-mono text-[12px] text-[#142238] dark:text-[#A9C4E2]">
            src/data/portfolioData.ts
          </code>.
        </p>
      </Reveal>
    </section>
  );
}
