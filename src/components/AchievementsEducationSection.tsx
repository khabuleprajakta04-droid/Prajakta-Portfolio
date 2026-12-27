import { EDUCATION, TRAINING_PROGRAMS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AchievementsEducationSection() {
  return (
    <section
      id="training"
      className="border-b border-[#E2E8F0] bg-[#F5F7FA] py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-12">
          {/* Left column: Training & Internship Programs */}
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
              Training &amp; Internships
            </h2>
            <p className="mt-3 text-[14.5px] text-[#697586] dark:text-slate-400">
              Virtual internships and structured technical and employability programs.
            </p>

            <div className="mt-8 space-y-4">
              {TRAINING_PROGRAMS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-5 transition-colors hover:border-[#A9C4E2] dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700"
                >
                  <h3 className="font-display text-[16px] font-semibold text-[#142238] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-[#5277A5] dark:text-[#A9C4E2]">
                    {item.organization}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#697586] dark:text-slate-400">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right column: Education divided stack matching reference */}
          <div id="education" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
              Education
            </h2>
            <p className="mt-3 text-[14.5px] text-[#697586] dark:text-slate-400">
              Academic foundation in engineering, artificial intelligence, and data science.
            </p>

            <div className="mt-8 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#111C31]">
              {EDUCATION.map((edu) => (
                <article key={edu.id} className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-[16.5px] font-semibold leading-snug text-[#142238] dark:text-white">
                      {edu.degree}
                    </h3>
                    {edu.period && (
                      <span className="font-mono text-[12px] font-medium tabular-nums text-[#5277A5] dark:text-[#A9C4E2]">
                        {edu.period}
                      </span>
                    )}
                  </div>

                  {edu.specialization && (
                    <p className="mt-1 text-[14px] font-medium text-[#263445] dark:text-slate-200">
                      {edu.specialization}
                    </p>
                  )}

                  <p className="mt-1.5 text-[14px] text-[#697586] dark:text-slate-400">
                    {edu.institution}
                  </p>

                  {edu.status && (
                    <p className="mt-2 text-[12.5px] font-medium text-[#5277A5] dark:text-[#A9C4E2]">
                      {edu.status}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
