import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { AchievementsEducationSection } from './components/AchievementsEducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';
import { HackathonsLeadershipSection } from './components/HackathonsLeadershipSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  CertificateModal,
  GithubLinkModal,
  ProjectPreviewModal,
  ResumeModal,
} from './components/PortfolioModals';
import { ProjectsSection } from './components/ProjectsSection';
import {
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  type CertificationItem,
  type ProjectItem,
} from './data/portfolioData';
import {
  deleteStoredFile,
  getAllStoredFiles,
  loadProjectLinks,
  saveProjectLink,
  saveStoredFile,
  type StoredFileRecord,
} from './lib/assetStore';
import { generateAtsResumePdf } from './lib/resumePdfGenerator';

const PHOTO_KEY = 'profile:photo';
const RESUME_KEY = 'profile:resume';
const THEME_KEY = 'prajakta-portfolio-theme';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [storedFiles, setStoredFiles] = useState<Record<string, StoredFileRecord>>({});
  const [objectUrls, setObjectUrls] = useState<Record<string, string>>({});
  const [projectLinks, setProjectLinks] = useState<Record<string, string>>(() =>
    loadProjectLinks()
  );

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [editingGithubProject, setEditingGithubProject] = useState<ProjectItem | null>(null);
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const objectUrlsRef = useRef<Record<string, string>>({});

  // Sync Tailwind v4 class-based dark mode with <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Load persisted files from IndexedDB on mount
  useEffect(() => {
    let cancelled = false;

    getAllStoredFiles()
      .then((records) => {
        if (cancelled) return;
        const urls: Record<string, string> = {};
        for (const [key, rec] of Object.entries(records)) {
          urls[key] = URL.createObjectURL(rec.blob);
        }
        objectUrlsRef.current = urls;
        setStoredFiles(records);
        setObjectUrls(urls);
      })
      .catch(() => {
        // IndexedDB may be unavailable in restricted contexts
      });

    return () => {
      cancelled = true;
      for (const url of Object.values(objectUrlsRef.current)) {
        URL.revokeObjectURL(url);
      }
      objectUrlsRef.current = {};
    };
  }, []);

  // Track active navigation section while scrolling
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleUploadFile = useCallback(async (key: string, file: File) => {
    const record = await saveStoredFile(key, file);
    const nextUrl = URL.createObjectURL(record.blob);
    setObjectUrls((prev) => {
      if (prev[key]) URL.revokeObjectURL(prev[key]);
      const updated = { ...prev, [key]: nextUrl };
      objectUrlsRef.current = updated;
      return updated;
    });
    setStoredFiles((prev) => ({ ...prev, [key]: record }));
  }, []);

  const handleRemoveFile = useCallback(async (key: string) => {
    await deleteStoredFile(key);
    setObjectUrls((prev) => {
      if (prev[key]) URL.revokeObjectURL(prev[key]);
      const updated = { ...prev };
      delete updated[key];
      objectUrlsRef.current = updated;
      return updated;
    });
    setStoredFiles((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  }, []);

  const resumeFile = storedFiles[RESUME_KEY] || null;
  const resumeUrl = objectUrls[RESUME_KEY] || PROFILE.staticResumeUrl;
  const photoUrl = objectUrls[PHOTO_KEY] || PROFILE.staticPhotoUrl;

  const triggerCustomResumeDownload = useCallback(() => {
    if (!resumeUrl) return;
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = resumeFile?.name || 'Prajakta_Khabule_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [resumeFile, resumeUrl]);

  const handleDownloadResume = useCallback(() => {
    if (resumeUrl) {
      triggerCustomResumeDownload();
      return;
    }
    generateAtsResumePdf(projectLinks);
  }, [projectLinks, resumeUrl, triggerCustomResumeDownload]);

  const handleSaveProjectGithubUrl = useCallback((projectId: string, url: string | null) => {
    const updated = saveProjectLink(projectId, url);
    setProjectLinks({ ...updated });
  }, []);

  const allEffectiveProjectUrls = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of PROJECTS) {
      const url = projectLinks[p.id] || p.githubUrl;
      if (url) map[p.id] = url;
    }
    return map;
  }, [projectLinks]);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#263445] transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
      <Navbar
        activeSection={activeSection}
        onDownloadResume={() => setResumeModalOpen(true)}
        hasResume={true}
      />

      <main>
        <HeroSection
          theme={theme}
          onToggleTheme={toggleTheme}
          photoUrl={photoUrl}
          hasCustomPhoto={Boolean(storedFiles[PHOTO_KEY])}
          onUploadPhoto={(file) => void handleUploadFile(PHOTO_KEY, file)}
          onRemovePhoto={() => void handleRemoveFile(PHOTO_KEY)}
          onDownloadResume={handleDownloadResume}
        />

        <AboutSkillsSection />

        <ProjectsSection
          projectLinks={projectLinks}
          onConfigureGithubLink={setEditingGithubProject}
          onPreviewProject={setPreviewProject}
        />

        <AchievementsEducationSection />

        <CertificationsSection
          storedFiles={storedFiles}
          onOpenCertificate={setActiveCert}
        />

        <HackathonsLeadershipSection />

        <ContactFooter
          theme={theme}
          onToggleTheme={toggleTheme}
          onManageResume={() => setResumeModalOpen(true)}
        />
      </main>

      {resumeModalOpen && (
        <ResumeModal
          projectLinks={projectLinks}
          resumeFile={resumeFile}
          resumeObjectUrl={objectUrls[RESUME_KEY] || null}
          onUploadResume={(file) => void handleUploadFile(RESUME_KEY, file)}
          onRemoveResume={() => void handleRemoveFile(RESUME_KEY)}
          onDownloadCustomResume={triggerCustomResumeDownload}
          onClose={() => setResumeModalOpen(false)}
        />
      )}

      {activeCert && (
        <CertificateModal
          certification={activeCert}
          storedFiles={storedFiles}
          objectUrls={objectUrls}
          onUploadFile={(key, file) => void handleUploadFile(key, file)}
          onRemoveFile={(key) => void handleRemoveFile(key)}
          onClose={() => setActiveCert(null)}
        />
      )}

      {editingGithubProject && (
        <GithubLinkModal
          project={editingGithubProject}
          currentUrl={
            projectLinks[editingGithubProject.id] || editingGithubProject.githubUrl
          }
          allOtherUrls={allEffectiveProjectUrls}
          onSave={handleSaveProjectGithubUrl}
          onClose={() => setEditingGithubProject(null)}
        />
      )}

      {previewProject && (
        <ProjectPreviewModal
          project={previewProject}
          githubUrl={projectLinks[previewProject.id] || previewProject.githubUrl}
          onConfigureGithubLink={setEditingGithubProject}
          onClose={() => setPreviewProject(null)}
        />
      )}
    </div>
  );
}
