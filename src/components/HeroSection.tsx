import { useRef } from 'react';
import {
  ArrowRight,
  Camera,
  Download,
  Github,
  Linkedin,
  Moon,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  photoUrl: string | null;
  hasCustomPhoto: boolean;
  onUploadPhoto: (file: File) => void;
  onRemovePhoto: () => void;
  onDownloadResume: () => void;
}

export function HeroSection({
  theme,
  onToggleTheme,
  photoUrl,
  hasCustomPhoto,
  onUploadPhoto,
  onRemovePhoto,
  onDownloadResume,
}: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUploadPhoto(file);
    }
    event.target.value = '';
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F5F7FA] dark:border-slate-800/80 dark:bg-[#0B1120]"
    >
      {/* Subtle ambient radial wash inspired by the reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_75%_20%,rgba(82,119,165,0.08),transparent_70%)] dark:bg-[radial-gradient(ellipse_65%_50%_at_75%_20%,rgba(169,196,226,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        {/* Two-column stretched split matching reference rhythm */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Quiet metadata line + Light/Dark toggle */}
              <div className="hero-enter stagger-1 mb-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[13.5px] font-medium text-[#697586] dark:text-slate-400">
                  <span>{PROFILE.shortDegree}</span>
                  <span aria-hidden="true" className="mx-2 text-[#CBD5E1] dark:text-slate-600">
                    ·
                  </span>
                  <span>Solapur, India</span>
                </p>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={
                    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                  }
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-medium text-[#263445] transition-colors duration-150 hover:border-[#A9C4E2] hover:text-[#142238] dark:border-slate-700 dark:bg-[#111C31] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:text-white"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span>Light mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-[#5277A5]" aria-hidden="true" />
                      <span>Dark mode</span>
                    </>
                  )}
                </button>
              </div>

              <h1
                className="hero-enter stagger-2 font-display font-bold tracking-tight text-[#142238] dark:text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.75rem)', lineHeight: 1.08 }}
              >
                Hi, I&apos;m {PROFILE.displayName}.
              </h1>

              <p className="hero-enter stagger-3 mt-5 max-w-2xl text-[18px] sm:text-[20px] font-medium leading-[1.48] text-[#263445] dark:text-[#A9C4E2]">
                {PROFILE.headline}
              </p>

              <p className="hero-enter stagger-4 mt-4 max-w-[60ch] text-[15px] sm:text-[16px] leading-[1.7] text-[#697586] dark:text-slate-400">
                {PROFILE.heroIntro}
              </p>
            </div>

            <div className="hero-enter stagger-5 mt-9">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#142238] px-5 py-2.5 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8]"
                >
                  <span>View My Projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-[14px] font-medium text-[#142238] transition-colors duration-150 hover:border-[#5277A5] hover:bg-[#F5F7FA] dark:border-slate-700 dark:bg-[#111C31] dark:text-slate-100 dark:hover:border-[#A9C4E2]/50 dark:hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#697586] dark:text-slate-400">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#142238] dark:hover:text-white whitespace-nowrap"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>github.com/khabuleprajakta04</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#5277A5] dark:hover:text-[#A9C4E2] whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Portrait upload placeholder matching left column height */}
          <div className="hero-portrait lg:col-span-5 flex">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload profile photograph"
            />

            <div className="group relative flex w-full min-h-[360px] lg:min-h-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_8px_30px_rgba(20,34,56,0.06)] dark:border-slate-800 dark:bg-[#111C31]">
              {photoUrl ? (
                <>
                  <img
                    src={photoUrl}
                    alt={`Profile photograph of ${PROFILE.fullName}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#142238]/85 via-[#142238]/45 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-medium text-[#142238] cursor-pointer hover:bg-[#F5F7FA]"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Replace Photo</span>
                    </button>
                    {hasCustomPhoto && (
                      <button
                        type="button"
                        onClick={onRemovePhoto}
                        aria-label="Remove uploaded profile photo"
                        className="inline-flex items-center justify-center rounded-md bg-[#142238]/80 p-1.5 text-white border border-white/20 cursor-pointer hover:bg-[#142238]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-full w-full flex-col items-center justify-center px-8 py-12 text-center cursor-pointer transition-colors duration-200 hover:bg-[#F5F7FA]/80 dark:hover:bg-[#142238]"
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#A9C4E2]/60 bg-[#F5F7FA] text-[#5277A5] dark:border-slate-700 dark:bg-[#142238] dark:text-[#A9C4E2]">
                    <Camera className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <p className="font-display mt-5 text-[17px] font-semibold text-[#142238] dark:text-white">
                    Profile Photo Placeholder
                  </p>
                  <p className="mt-2 max-w-[26ch] text-[13px] leading-relaxed text-[#697586] dark:text-slate-400">
                    Click to upload your professional photograph (JPG, PNG, or WebP). Persists in this browser.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#5277A5]/40 bg-white px-4 py-2 text-[12.5px] font-medium text-[#142238] transition-colors group-hover:border-[#142238] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:group-hover:border-[#A9C4E2]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Upload Photo</span>
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip right below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0] md:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          {PROFILE.summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white px-5 py-4 dark:bg-[#111C31]"
            >
              <p className="text-[12px] font-medium text-[#697586] dark:text-slate-400">
                {stat.label}
              </p>
              <p className="font-display mt-1 text-[14.5px] font-semibold text-[#142238] dark:text-white tabular-nums">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
