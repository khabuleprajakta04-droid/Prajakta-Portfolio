import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onDownloadResume: () => void;
  hasResume: boolean;
}

export function Navbar({ activeSection, onDownloadResume, hasResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-[#E2E8F0] dark:border-slate-800 shadow-[0_1px_12px_rgba(20,34,56,0.05)]'
          : 'bg-[#F5F7FA]/90 dark:bg-[#0B1120]/90 backdrop-blur-sm border-[#E2E8F0]/70 dark:border-slate-800/70'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          className="font-display flex items-center gap-2.5 text-[15px] font-bold tracking-tight text-[#142238] dark:text-white whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#142238] text-[11px] font-bold tracking-wider text-white dark:bg-[#5277A5]"
          >
            {PROFILE.monogram}
          </span>
          <span>{PROFILE.displayName}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#142238] dark:text-white'
                    : 'text-[#697586] hover:text-[#142238] dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#5277A5] dark:bg-[#A9C4E2] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onDownloadResume}
            title={hasResume ? 'Preview or download ATS resume PDF' : 'Manage PDF resume'}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#142238] px-4 py-2 text-[13px] font-medium text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#142238] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-5 py-4 dark:border-slate-800 dark:bg-[#0F172A]">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F5F7FA] text-[#142238] dark:bg-slate-800 dark:text-white'
                      : 'text-[#697586] hover:bg-[#F5F7FA] hover:text-[#142238] dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onDownloadResume();
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#142238] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] cursor-pointer transition-colors"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </button>
        </div>
      )}
    </header>
  );
}
