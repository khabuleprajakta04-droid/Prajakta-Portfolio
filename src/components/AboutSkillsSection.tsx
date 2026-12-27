import {
  BarChart3,
  Check,
  Code2,
  Database,
  Globe,
  Users,
} from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  CORE_STRENGTHS,
  PROFILE,
  SKILL_CATEGORIES,
  type SkillCategory,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

const SKILL_ICONS: Record<SkillCategory['iconKey'], typeof Code2> = {
  code: Code2,
  database: Database,
  chart: BarChart3,
  globe: Globe,
  users: Users,
};

export function AboutSkillsSection() {
  return (
    <>
      {/* About Me */}
      <section
        id="about"
        className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]"
      >
        <Reveal className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
                About Me
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[#697586] dark:text-slate-400">
                Combining AI &amp; Data Science coursework with practical software development and analytics.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#263445] dark:text-slate-300 max-w-[66ch]">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-8 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <h3 className="font-display text-[13.5px] font-semibold text-[#142238] dark:text-white">
                    Focus Areas
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-[14px] text-[#697586] dark:text-slate-400">
                    {PROFILE.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-[13.5px] font-semibold text-[#142238] dark:text-white">
                    Academic Snapshot
                  </h3>
                  <dl className="mt-3 space-y-2 text-[14px]">
                    <div>
                      <dt className="text-[12px] text-[#697586] dark:text-slate-400">
                        Degree
                      </dt>
                      <dd className="font-medium text-[#263445] dark:text-slate-200">
                        {PROFILE.degree} · {PROFILE.specialization}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#697586] dark:text-slate-400">
                        College
                      </dt>
                      <dd className="font-medium text-[#263445] dark:text-slate-200">
                        {PROFILE.college}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[12px] text-[#697586] dark:text-slate-400">
                        Location
                      </dt>
                      <dd className="font-medium text-[#263445] dark:text-slate-200">
                        {PROFILE.location}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Technical Skills + Core Strengths band */}
      <section
        id="skills"
        className="border-b border-[#E2E8F0] bg-[#F5F7FA] py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
      >
        <Reveal className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
              Technical Skills
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#697586] dark:text-slate-400">
              Languages, databases, analytics tools, and core strengths I bring to software and data projects.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = SKILL_ICONS[category.iconKey];
              return (
                <article
                  key={category.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C4E2] hover:shadow-[0_8px_24px_rgba(20,34,56,0.06)] dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA] text-[#5277A5] dark:bg-[#0F172A] dark:text-[#A9C4E2]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-[15.5px] font-semibold text-[#142238] dark:text-white">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-[14px] leading-[1.85] text-[#263445] dark:text-slate-300">
                    {category.skills.join(' · ')}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Compact Core Strengths strip matching reference soft-skills band */}
          <div className="mt-10 rounded-xl border border-[#E2E8F0] bg-white p-6 dark:border-slate-800 dark:bg-[#111C31]">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <h3 className="font-display text-[14.5px] font-semibold text-[#142238] dark:text-white whitespace-nowrap shrink-0">
                Personal Strengths
              </h3>
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                {CORE_STRENGTHS.map((strength) => (
                  <li
                    key={strength}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#263445] dark:text-slate-300"
                  >
                    <Check
                      className="h-4 w-4 text-[#5277A5] dark:text-[#A9C4E2]"
                      aria-hidden="true"
                    />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
