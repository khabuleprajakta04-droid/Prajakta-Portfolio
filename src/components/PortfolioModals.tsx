import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  Github,
  Printer,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  PROFILE,
  RESUME_DATA,
  type CertificationItem,
  type ProjectItem,
} from '../data/portfolioData';
import { generateAtsResumePdf } from '../lib/resumePdfGenerator';
import {
  formatFileSize,
  isValidHttpUrl,
  type StoredFileRecord,
} from '../lib/assetStore';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-xl',
}: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/70 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`modal-panel relative flex max-h-[90vh] w-full ${maxWidthClass} flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_64px_rgba(15,26,43,0.28)] dark:border-slate-700 dark:bg-[#111C31]`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4 dark:border-slate-800">
          <div className="min-w-0">
            <h2 className="font-display text-[18px] font-semibold text-[#142238] leading-snug dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-[13px] text-[#697586] dark:text-slate-400">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#697586] transition-colors hover:bg-[#F5F7FA] hover:text-[#142238] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5 text-[#263445] dark:text-slate-200">
          {children}
        </div>
      </div>
    </div>
  );
}

/* 1. Resume Preview & Download Modal */
interface ResumeModalProps {
  projectLinks: Record<string, string>;
  resumeFile: StoredFileRecord | null;
  resumeObjectUrl: string | null;
  onUploadResume: (file: File) => void;
  onRemoveResume: () => void;
  onDownloadCustomResume: () => void;
  onClose: () => void;
}

export function ResumeModal({
  projectLinks,
  resumeFile,
  resumeObjectUrl,
  onUploadResume,
  onRemoveResume,
  onDownloadCustomResume,
  onClose,
}: ResumeModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'custom'>('preview');
  const [error, setError] = useState<string | null>(null);
  const effectiveCustomUrl = resumeObjectUrl || PROFILE.staticResumeUrl;

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a valid PDF file (.pdf).');
      return;
    }
    setError(null);
    onUploadResume(file);
  };

  const handleDownloadGenerated = () => {
    generateAtsResumePdf(projectLinks);
  };

  return (
    <ModalShell
      title="Resume"
      subtitle="ATS-friendly single-page resume formatted after the reference layout."
      onClose={onClose}
      maxWidthClass="max-w-4xl"
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleFile}
        className="sr-only"
      />

      {/* Action toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Resume view mode"
          className="inline-flex items-center gap-1 rounded-lg bg-[#F5F7FA] p-1 dark:bg-slate-800/80"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'preview'}
            onClick={() => setActiveTab('preview')}
            className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium cursor-pointer transition-colors ${
              activeTab === 'preview'
                ? 'bg-white text-[#142238] shadow-sm dark:bg-[#142238] dark:text-white'
                : 'text-[#697586] hover:text-[#142238] dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            ATS Resume Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'custom'}
            onClick={() => setActiveTab('custom')}
            className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium cursor-pointer transition-colors ${
              activeTab === 'custom'
                ? 'bg-white text-[#142238] shadow-sm dark:bg-[#142238] dark:text-white'
                : 'text-[#697586] hover:text-[#142238] dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Custom PDF{effectiveCustomUrl ? ' · Attached' : ''}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeTab === 'preview' ? (
            <>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-[13px] font-medium text-[#263445] hover:border-[#A9C4E2] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:border-slate-500 cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadGenerated}
                className="inline-flex items-center gap-2 rounded-lg bg-[#142238] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] cursor-pointer whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </button>
            </>
          ) : effectiveCustomUrl ? (
            <button
              type="button"
              onClick={onDownloadCustomResume}
              className="inline-flex items-center gap-2 rounded-lg bg-[#142238] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Uploaded PDF</span>
            </button>
          ) : null}
        </div>
      </div>

      {activeTab === 'preview' ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#E9EEF5] p-3 sm:p-6 dark:border-slate-700 dark:bg-[#0B1120]">
          {/* Live A4 ATS Resume Sheet styled directly after Shruti's reference PDF */}
          <div
            id="ats-resume-sheet"
            className="mx-auto max-w-[720px] rounded-sm border border-[#D8E0EB] bg-white px-7 py-8 text-[#263445] shadow-[0_6px_28px_rgba(20,34,56,0.08)] sm:px-10 sm:py-10"
          >
            {/* Header */}
            <div className="text-center">
              <h1 className="font-display text-[22px] sm:text-[24px] font-bold tracking-[0.04em] text-[#142238] uppercase">
                {RESUME_DATA.fullName}
              </h1>
              <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11.5px] sm:text-[12px] text-[#263445]">
                <span>{RESUME_DATA.location}</span>
                <span className="text-[#94A3B8]" aria-hidden="true">|</span>
                <a
                  href={`mailto:${RESUME_DATA.email}`}
                  className="text-[#1D4E89] underline underline-offset-2 hover:text-[#142238]"
                >
                  {RESUME_DATA.email}
                </a>
                <span className="text-[#94A3B8]" aria-hidden="true">|</span>
                <a
                  href={RESUME_DATA.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4E89] underline underline-offset-2 hover:text-[#142238]"
                >
                  LinkedIn
                </a>
                <span className="text-[#94A3B8]" aria-hidden="true">|</span>
                <a
                  href={RESUME_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1D4E89] underline underline-offset-2 hover:text-[#142238]"
                >
                  GitHub
                </a>
              </p>
            </div>

            {/* Career Objective */}
            <div className="mt-5">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Career Objective
              </h2>
              <p className="mt-2 text-[11.5px] leading-[1.52] text-[#263445]">
                {RESUME_DATA.careerObjective}
              </p>
            </div>

            {/* Technical Skills */}
            <div className="mt-4">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Technical Skills
              </h2>
              <div className="mt-2 space-y-1 text-[11.5px] leading-[1.48] text-[#263445]">
                {RESUME_DATA.skills.map((row) => (
                  <p key={row.label}>
                    <span className="font-bold text-[#142238]">{row.label}:</span>{' '}
                    {row.items}
                  </p>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="mt-4">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Projects
              </h2>
              <div className="mt-2 space-y-3">
                {RESUME_DATA.projects.map((project) => {
                  const repoUrl = projectLinks[project.id];
                  return (
                    <div key={project.id} className="text-[11.5px] leading-[1.45]">
                      <div className="flex flex-wrap items-baseline gap-x-1.5">
                        <span className="font-bold text-[#142238]">{project.title}</span>
                        {repoUrl && (
                          <>
                            <span className="text-[#94A3B8]" aria-hidden="true">|</span>
                            <a
                              href={repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-medium text-[#1D4E89] underline underline-offset-2 hover:text-[#142238]"
                            >
                              GitHub
                            </a>
                          </>
                        )}
                      </div>
                      <p className="italic text-[10.8px] text-[#556274]">
                        Stack: {project.stack}
                      </p>
                      <p className="mt-0.5 pl-3 relative text-[#263445]">
                        <span aria-hidden="true" className="absolute left-0 top-0">
                          •
                        </span>
                        {project.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <div className="mt-4">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Education
              </h2>
              <div className="mt-2 space-y-2 text-[11.5px] leading-[1.45]">
                {RESUME_DATA.education.map((edu) => (
                  <div key={edu.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-[#142238]">{edu.title}</span>
                      {edu.period && (
                        <span className="italic text-[10.8px] text-[#556274] tabular-nums">
                          {edu.period}
                        </span>
                      )}
                    </div>
                    <p className="text-[#263445]">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-4">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Certifications
              </h2>
              <ul className="mt-2 space-y-1 pl-3 text-[11.5px] leading-[1.45] text-[#263445]">
                {RESUME_DATA.certifications.map((cert) => (
                  <li key={cert} className="relative">
                    <span aria-hidden="true" className="absolute -left-3 top-0">
                      •
                    </span>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            {/* Achievements */}
            <div className="mt-4">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Achievements
              </h2>
              <ul className="mt-2 space-y-1 pl-3 text-[11.5px] leading-[1.45] text-[#263445]">
                {RESUME_DATA.achievements.map((item) => (
                  <li key={item} className="relative">
                    <span aria-hidden="true" className="absolute -left-3 top-0">
                      •
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Hackathons & Technical Participation */}
            <div className="mt-4">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Hackathons &amp; Technical Participation
              </h2>
              <ul className="mt-2 space-y-1 pl-3 text-[11.5px] leading-[1.45] text-[#263445]">
                {RESUME_DATA.hackathons.map((entry) => (
                  <li key={entry} className="relative">
                    <span aria-hidden="true" className="absolute -left-3 top-0">
                      •
                    </span>
                    {entry}
                  </li>
                ))}
              </ul>
            </div>

            {/* Leadership & Responsibilities */}
            <div className="mt-4">
              <h2 className="border-b-[1.5px] border-[#1C4575] pb-0.5 text-[11px] font-bold tracking-[0.08em] text-[#1C4575] uppercase">
                Leadership &amp; Responsibilities
              </h2>
              <ul className="mt-2 space-y-1 pl-3 text-[11.5px] leading-[1.45] text-[#263445]">
                {RESUME_DATA.leadership.map((entry) => (
                  <li key={entry} className="relative">
                    <span aria-hidden="true" className="absolute -left-3 top-0">
                      •
                    </span>
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-3 text-center text-[12px] text-[#697586] dark:text-slate-400">
            Any GitHub URLs you link to your project cards are automatically included as clickable links inside the downloaded PDF.
          </p>
        </div>
      ) : effectiveCustomUrl ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] p-4 dark:border-slate-700 dark:bg-[#0F172A]">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#142238] text-white dark:bg-[#5277A5]">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium text-[#142238] dark:text-white">
                  {resumeFile?.name || 'resume.pdf'}
                </p>
                {resumeFile && (
                  <p className="text-[12px] text-[#697586] tabular-nums dark:text-slate-400">
                    {formatFileSize(resumeFile.size)} · Stored locally
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-[13px] font-medium text-[#263445] hover:border-[#A9C4E2] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-200 dark:hover:border-slate-500 cursor-pointer"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Replace PDF</span>
            </button>
            {resumeFile && (
              <button
                type="button"
                onClick={onRemoveResume}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-2 text-[13px] font-medium text-[#697586] hover:border-red-300 hover:text-red-700 dark:border-slate-700 dark:text-slate-400 dark:hover:border-red-500/50 dark:hover:text-red-400 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#A9C4E2] bg-[#F5F7FA] p-8 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <FileText className="mx-auto h-9 w-9 text-[#5277A5] dark:text-[#A9C4E2]" aria-hidden="true" />
          <p className="font-display mt-3 text-[15px] font-semibold text-[#142238] dark:text-white">
            Optional: Upload your own custom PDF
          </p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#697586] dark:text-slate-400">
            Your built-in ATS-friendly resume is ready to preview and download from the first tab. If you prefer to attach an externally edited PDF file, upload it here.
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#142238] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] cursor-pointer"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Upload Custom PDF</span>
          </button>
        </div>
      )}

      {error && (
        <p className="mt-3 text-[13px] font-medium text-red-700 dark:text-red-400">{error}</p>
      )}
    </ModalShell>
  );
}

/* 2. Certificate Viewer Modal */
interface CertificateModalProps {
  certification: CertificationItem;
  storedFiles: Record<string, StoredFileRecord>;
  objectUrls: Record<string, string>;
  onUploadFile: (storageKey: string, file: File) => void;
  onRemoveFile: (storageKey: string) => void;
  onClose: () => void;
}

export function CertificateModal({
  certification,
  storedFiles,
  objectUrls,
  onUploadFile,
  onRemoveFile,
  onClose,
}: CertificateModalProps) {
  const [selectedSlotId, setSelectedSlotId] = useState(certification.slots[0].id);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeSlot =
    certification.slots.find((s) => s.id === selectedSlotId) || certification.slots[0];
  const storageKey = `cert:${activeSlot.id}`;
  const fileRecord = storedFiles[storageKey] || null;
  const fileUrl = objectUrls[storageKey] || activeSlot.staticAssetUrl || null;
  const isPdf =
    fileRecord?.type === 'application/pdf' ||
    fileRecord?.name.toLowerCase().endsWith('.pdf') ||
    (activeSlot.staticAssetUrl?.toLowerCase().endsWith('.pdf') ?? false);

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) onUploadFile(storageKey, file);
  };

  return (
    <ModalShell
      title={certification.title}
      subtitle={[certification.organization, certification.association]
        .filter(Boolean)
        .join(' · ')}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf,.pdf"
        onChange={handleUpload}
        className="sr-only"
      />

      {certification.slots.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-1.5 rounded-lg bg-[#F5F7FA] p-1 dark:bg-slate-800/80">
          {certification.slots.map((slot) => {
            const hasFile = Boolean(storedFiles[`cert:${slot.id}`] || slot.staticAssetUrl);
            const active = slot.id === activeSlot.id;
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => setSelectedSlotId(slot.id)}
                className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#142238] shadow-sm dark:bg-[#142238] dark:text-white'
                    : 'text-[#697586] hover:text-[#142238] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {slot.label}
                {hasFile ? ' · Attached' : ''}
              </button>
            );
          })}
        </div>
      )}

      {fileUrl ? (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F5F7FA] dark:border-slate-700 dark:bg-[#0F172A]">
            {isPdf ? (
              <object
                data={fileUrl}
                type="application/pdf"
                className="h-[460px] w-full"
                aria-label={activeSlot.label}
              >
                <div className="p-8 text-center">
                  <p className="text-[14px] text-[#263445] dark:text-slate-200">
                    PDF preview is unavailable in this browser frame.
                  </p>
                  <a
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#142238] px-4 py-2 text-[13px] font-medium text-white dark:bg-[#5277A5]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open PDF</span>
                  </a>
                </div>
              </object>
            ) : (
              <img
                src={fileUrl}
                alt={activeSlot.label}
                className="max-h-[520px] w-full object-contain bg-white dark:bg-[#0B1120]"
              />
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="truncate text-[12.5px] text-[#697586] dark:text-slate-400">
              {fileRecord
                ? `${fileRecord.name} · ${formatFileSize(fileRecord.size)}`
                : activeSlot.label}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={fileUrl}
                download={fileRecord?.name || `${activeSlot.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#142238] px-3.5 py-2 text-[12.5px] font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </a>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-[12.5px] font-medium text-[#263445] hover:border-[#A9C4E2] dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replace</span>
              </button>
              {fileRecord && (
                <button
                  type="button"
                  onClick={() => onRemoveFile(storageKey)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-2 text-[12.5px] font-medium text-[#697586] hover:border-red-300 hover:text-red-700 dark:border-slate-700 dark:text-slate-400 dark:hover:border-red-500/50 dark:hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[#A9C4E2] bg-[#F5F7FA] p-10 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <FileText className="mx-auto h-9 w-9 text-[#5277A5] dark:text-[#A9C4E2]" aria-hidden="true" />
          <p className="font-display mt-3 text-[15px] font-semibold text-[#142238] dark:text-white">
            {activeSlot.label} — Not yet uploaded
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-[#697586] dark:text-slate-400">
            No fabricated certificates, IDs, or dates are shown. Attach your original image (JPG/PNG) or PDF certificate to preview it here.
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#142238] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] cursor-pointer"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Upload Original Certificate</span>
          </button>
        </div>
      )}
    </ModalShell>
  );
}

/* 3. Per-Project GitHub URL Modal */
interface GithubLinkModalProps {
  project: ProjectItem;
  currentUrl: string | null;
  allOtherUrls: Record<string, string>;
  onSave: (projectId: string, url: string | null) => void;
  onClose: () => void;
}

export function GithubLinkModal({
  project,
  currentUrl,
  allOtherUrls,
  onSave,
  onClose,
}: GithubLinkModalProps) {
  const [urlInput, setUrlInput] = useState(currentUrl || '');
  const [error, setError] = useState<string | null>(null);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      onSave(project.id, null);
      onClose();
      return;
    }
    if (!isValidHttpUrl(trimmed)) {
      setError('Enter a complete repository URL starting with https:// (e.g. https://github.com/khabuleprajakta04/repo-name).');
      return;
    }
    const duplicateEntry = Object.entries(allOtherUrls).find(
      ([otherId, otherUrl]) =>
        otherId !== project.id &&
        otherUrl.replace(/\/+$/, '').toLowerCase() === trimmed.replace(/\/+$/, '').toLowerCase()
    );
    if (duplicateEntry) {
      setError('This repository URL is already assigned to another project. Each project must have its own unique repository URL.');
      return;
    }
    onSave(project.id, trimmed);
    onClose();
  };

  return (
    <ModalShell
      title="GitHub Repository Link"
      subtitle={project.title}
      onClose={onClose}
      maxWidthClass="max-w-lg"
    >
      <form onSubmit={handleSave} className="space-y-4">
        <p className="text-[13.5px] leading-relaxed text-[#697586] dark:text-slate-400">
          No repository URL has been generated or fabricated for this project. Paste its exact GitHub repository URL below to activate the{' '}
          <span className="font-medium text-[#263445] dark:text-slate-200">View on GitHub</span> button.
        </p>

        <div>
          <label
            htmlFor="repo-url-input"
            className="block text-[13px] font-medium text-[#263445] dark:text-slate-200"
          >
            Repository URL
          </label>
          <input
            id="repo-url-input"
            type="url"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              setError(null);
            }}
            placeholder="https://github.com/khabuleprajakta04/your-project-repo"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F5F7FA]/60 px-3.5 py-2.5 text-[14px] text-[#263445] placeholder:text-[#697586]/65 focus:border-[#5277A5] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#A9C4E2]"
          />
          {error && (
            <p className="mt-2 text-[12.5px] font-medium text-red-700 dark:text-red-400">{error}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onSave(project.id, null);
              onClose();
            }}
            className="text-[13px] font-medium text-[#697586] hover:text-[#142238] dark:text-slate-400 dark:hover:text-white cursor-pointer"
          >
            Clear URL
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E2E8F0] px-4 py-2 text-[13px] font-medium text-[#263445] hover:bg-[#F5F7FA] dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#142238] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] cursor-pointer"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>Save Repository Link</span>
            </button>
          </div>
        </div>
      </form>
    </ModalShell>
  );
}

/* 4. Project Preview Lightbox */
interface ProjectPreviewModalProps {
  project: ProjectItem;
  githubUrl: string | null;
  onConfigureGithubLink: (project: ProjectItem) => void;
  onClose: () => void;
}

export function ProjectPreviewModal({
  project,
  githubUrl,
  onConfigureGithubLink,
  onClose,
}: ProjectPreviewModalProps) {
  return (
    <ModalShell
      title={project.title}
      subtitle={`${project.index} / ${project.shortCategory}`}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-5">
        <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#142238] dark:border-slate-700">
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="max-h-[420px] w-full object-cover"
          />
        </div>

        <p className="text-[14.5px] leading-[1.7] text-[#263445] dark:text-slate-300">
          {project.description}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="border-t border-[#E2E8F0] pt-4 dark:border-slate-800">
            <p className="text-[12.5px] font-semibold text-[#142238] dark:text-white">
              Competitions Featured
            </p>
            <p className="mt-1 text-[13.5px] text-[#697586] dark:text-slate-400">
              {project.highlights.join(' · ')}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 dark:border-slate-800">
          <p className="text-[13px] font-medium text-[#5277A5] dark:text-[#A9C4E2]">
            {project.techStack.join(' · ')}
          </p>

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#142238] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onConfigureGithubLink(project);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#5277A5]/45 bg-[#F5F7FA] px-4 py-2 text-[13px] font-medium text-[#142238] hover:border-[#5277A5] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:hover:border-[#A9C4E2]/50 cursor-pointer"
            >
              <Github className="h-4 w-4 text-[#5277A5] dark:text-[#A9C4E2]" aria-hidden="true" />
              <span>Link GitHub Repository</span>
            </button>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
