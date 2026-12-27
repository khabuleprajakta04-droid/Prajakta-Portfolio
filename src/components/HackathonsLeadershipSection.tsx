import { Users, Wrench } from 'lucide-react';
import { HACKATHONS, LEADERSHIP } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function HackathonsLeadershipSection() {
  return (
    <div className="border-b border-[#E2E8F0] bg-[#F5F7FA] py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-6xl space-y-20 px-5 sm:px-6 lg:px-8">
        {/* Section 1: Hackathons & Technical Participation */}
        <section id="hackathons" className="scroll-mt-24">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
                Hackathons &amp; Technical Participation
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#697586] dark:text-slate-400">
                Collaborative problem-solving and engineering teamwork across national hackathon events.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {HACKATHONS.map((entry) => (
                <article
                  key={entry.id}
                  className="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C4E2] hover:shadow-[0_8px_24px_rgba(20,34,56,0.06)] dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F5F7FA] text-[#5277A5] dark:border-slate-700 dark:bg-[#0F172A] dark:text-[#A9C4E2]">
                      <Wrench className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-[12.5px] font-medium text-[#5277A5] dark:text-[#A9C4E2]">
                      {entry.role}
                      <span className="mx-1.5 text-[#CBD5E1] dark:text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{entry.year}</span>
                    </p>
                  </div>

                  <h3 className="font-display mt-4 text-[17.5px] font-semibold leading-snug text-[#142238] dark:text-white">
                    {entry.title}
                  </h3>

                  <ul className="mt-4 space-y-2 text-[14px] leading-relaxed text-[#697586] dark:text-slate-400">
                    {entry.points.map((point) => (
                      <li key={point} className="relative pl-4">
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[9px] h-1.5 w-1.5 rounded-full bg-[#A9C4E2] dark:bg-[#5277A5]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Section 2: Leadership & Responsibilities */}
        <section
          id="leadership"
          className="scroll-mt-24 border-t border-[#E2E8F0] pt-16 dark:border-slate-800/80"
        >
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
                Leadership &amp; Responsibilities
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#697586] dark:text-slate-400">
                Department-level coordination, planning, and collaboration supporting student events.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              {LEADERSHIP.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:border-[#A9C4E2] hover:shadow-[0_8px_24px_rgba(20,34,56,0.06)] dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700 sm:p-7"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F5F7FA] text-[#5277A5] dark:border-slate-700 dark:bg-[#0F172A] dark:text-[#A9C4E2]">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[18px] font-semibold text-[#142238] dark:text-white">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] font-medium text-[#5277A5] dark:text-[#A9C4E2]">
                        {item.scope}
                      </p>

                      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 text-[14px] leading-relaxed text-[#697586] dark:text-slate-400 md:grid-cols-2">
                        {item.points.map((point) => (
                          <li key={point} className="relative pl-4">
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-[9px] h-1.5 w-1.5 rounded-full bg-[#A9C4E2] dark:bg-[#5277A5]"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
