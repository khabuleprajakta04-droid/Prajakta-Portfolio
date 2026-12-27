import { Award, FileCheck2, FileText, Medal, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type CertificationItem,
} from '../data/portfolioData';
import type { StoredFileRecord } from '../lib/assetStore';
import { Reveal } from './Reveal';

interface CertificationsSectionProps {
  storedFiles: Record<string, StoredFileRecord>;
  onOpenCertificate: (cert: CertificationItem) => void;
}

export function CertificationsSection({
  storedFiles,
  onOpenCertificate,
}: CertificationsSectionProps) {
  return (
    <section
      id="certifications"
      className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]"
    >
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
            Certifications &amp; Achievements
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#697586] dark:text-slate-400">
            Individual certification cards ready for original image or PDF uploads, alongside national-level competition honors.
          </p>
        </div>

        {/* 5 Individual Professional Certification Cards */}
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-[14px] font-semibold text-[#142238] dark:text-white">
              Certifications
            </h3>
            <p className="text-[12.5px] text-[#697586] dark:text-slate-400 tabular-nums">
              {CERTIFICATIONS.length} Individual Certificates
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => {
              const slot = cert.slots[0];
              const hasUploaded = Boolean(
                storedFiles[`cert:${slot.id}`] || slot.staticAssetUrl
              );

              return (
                <article
                  key={cert.id}
                  className="flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#F5F7FA]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C4E2] hover:bg-white hover:shadow-[0_8px_24px_rgba(20,34,56,0.06)] dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#5277A5] dark:border-slate-700 dark:bg-[#0F172A] dark:text-[#A9C4E2]">
                      {hasUploaded ? (
                        <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Award className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-[12px] font-medium text-[#697586] dark:text-slate-400">
                      {hasUploaded ? 'Attached' : 'Ready for upload'}
                    </span>
                  </div>

                  <h4 className="font-display mt-4 text-[16.5px] font-semibold leading-[1.35] text-[#142238] dark:text-white">
                    {cert.title}
                  </h4>

                  {(cert.organization || cert.association) && (
                    <div className="mt-2 space-y-0.5 text-[13px]">
                      {cert.organization && (
                        <p className="font-medium text-[#5277A5] dark:text-[#A9C4E2]">
                          {cert.organization}
                        </p>
                      )}
                      {cert.association && (
                        <p className="text-[#697586] dark:text-slate-400">
                          {cert.association}
                        </p>
                      )}
                    </div>
                  )}

                  {cert.details.length > 0 && (
                    <p className="mt-3 text-[13px] leading-relaxed text-[#697586] dark:text-slate-400">
                      {cert.details.join(' · ')}
                    </p>
                  )}

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(cert)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[13px] font-medium cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                        hasUploaded
                          ? 'bg-[#142238] text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8]'
                          : 'border border-[#E2E8F0] bg-white text-[#142238] hover:border-[#5277A5] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:border-[#A9C4E2]/50'
                      }`}
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Achievements cards preserved unchanged */}
        <div id="achievements" className="mt-16 scroll-mt-24">
          <h3 className="font-display text-[14px] font-semibold text-[#142238] dark:text-white">
            Achievements &amp; Honors
          </h3>

          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ACHIEVEMENTS.map((item, idx) => {
              const isWinner = item.type === 'Winner';
              return (
                <article
                  key={item.id}
                  className="flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A9C4E2] dark:border-slate-800 dark:bg-[#111C31] dark:hover:border-slate-700"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#5277A5] border border-[#E2E8F0] dark:border-slate-700 dark:bg-[#0F172A] dark:text-[#A9C4E2]">
                      {isWinner ? (
                        <Trophy className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Medal className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <span className="font-mono text-[12px] text-[#697586] tabular-nums dark:text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="mt-4 text-[13px] font-semibold text-[#5277A5] dark:text-[#A9C4E2]">
                    {item.recognition}
                  </p>
                  <h4 className="font-display mt-1 text-[16px] font-semibold leading-[1.4] text-[#142238] dark:text-white">
                    {item.event}
                  </h4>
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
