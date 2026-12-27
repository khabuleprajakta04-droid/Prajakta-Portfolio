import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Send,
  Sun,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactFooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onManageResume: () => void;
}

export function ContactFooter({
  theme,
  onToggleTheme,
  onManageResume,
}: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [draftOpened, setDraftOpened] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked silently
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject =
      subject.trim() || `Portfolio inquiry from ${name.trim() || 'a visitor'}`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Reply Email: ${email.trim()}`,
      '',
      message.trim(),
    ];
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;
    setDraftOpened(true);
  };

  return (
    <>
      <section
        id="contact"
        className="border-b border-[#E2E8F0] bg-white py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#0F172A]"
      >
        <Reveal className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#142238] sm:text-3xl dark:text-white">
                Get in Touch
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#697586] dark:text-slate-400">
                Have an opportunity or an interesting project? Let&apos;s connect and build something meaningful!
              </p>

              <div className="mt-8 space-y-5 border-t border-[#E2E8F0] pt-8 dark:border-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5277A5] dark:text-[#A9C4E2]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[12px] font-medium text-[#697586] dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-[14.5px] font-medium text-[#142238] hover:text-[#5277A5] dark:text-white dark:hover:text-[#A9C4E2] transition-colors break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#263445] transition-colors hover:border-[#A9C4E2] dark:border-slate-700 dark:bg-[#111C31] dark:text-slate-200 dark:hover:border-slate-600 cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#5277A5] dark:text-[#A9C4E2]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3">
                  <Github
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5277A5] dark:text-[#A9C4E2]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#697586] dark:text-slate-400">
                      GitHub
                    </p>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14.5px] font-medium text-[#142238] hover:text-[#5277A5] dark:text-white dark:hover:text-[#A9C4E2] transition-colors break-all"
                    >
                      github.com/khabuleprajakta04
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Linkedin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5277A5] dark:text-[#A9C4E2]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#697586] dark:text-slate-400">
                      LinkedIn
                    </p>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14.5px] font-medium text-[#142238] hover:text-[#5277A5] dark:text-white dark:hover:text-[#A9C4E2] transition-colors break-all"
                    >
                      linkedin.com/in/prajakta-khabule-15b4532ab
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#5277A5] dark:text-[#A9C4E2]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[12px] font-medium text-[#697586] dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-[14.5px] font-medium text-[#142238] dark:text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-[#E2E8F0] bg-[#F5F7FA]/75 p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111C31]"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#263445] dark:text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setDraftOpened(false);
                      }}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F5F7FA]/60 px-3.5 py-2.5 text-[14px] text-[#263445] placeholder:text-[#697586]/70 focus:border-[#5277A5] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#A9C4E2]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#263445] dark:text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setDraftOpened(false);
                      }}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F5F7FA]/60 px-3.5 py-2.5 text-[14px] text-[#263445] placeholder:text-[#697586]/70 focus:border-[#5277A5] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#A9C4E2]"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13px] font-medium text-[#263445] dark:text-slate-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      setDraftOpened(false);
                    }}
                    placeholder="Software Developer / Data Analyst Opportunity"
                    className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F5F7FA]/60 px-3.5 py-2.5 text-[14px] text-[#263445] placeholder:text-[#697586]/70 focus:border-[#5277A5] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#A9C4E2]"
                  />
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#263445] dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setDraftOpened(false);
                    }}
                    placeholder="Share details about the role, internship, or project."
                    className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F5F7FA]/60 px-3.5 py-2.5 text-[14px] text-[#263445] placeholder:text-[#697586]/70 focus:border-[#5277A5] focus:bg-white focus:outline-none resize-y dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#A9C4E2]"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#142238] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1d304e] dark:bg-[#5277A5] dark:hover:bg-[#6187b8] cursor-pointer whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <p className="text-[12px] leading-relaxed text-[#697586] dark:text-slate-400 sm:text-right">
                    Opens a pre-filled draft in your email app to{' '}
                    <span className="font-medium text-[#263445] dark:text-slate-200">
                      {PROFILE.email}
                    </span>.
                  </p>
                </div>

                {draftOpened && (
                  <p
                    role="status"
                    className="mt-4 rounded-lg border border-[#A9C4E2]/60 bg-[#F5F7FA] px-4 py-3 text-[13px] text-[#263445] dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-300"
                  >
                    Your email draft was handed off to your default email client. If no app opened, copy{' '}
                    <span className="font-medium text-[#142238] dark:text-white">
                      {PROFILE.email}
                    </span>{' '}
                    above to send directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Clean Minimal Footer matching reference */}
      <footer className="bg-[#F5F7FA] py-10 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[14px] font-medium text-[#263445] dark:text-slate-200">
                &copy; 2026 {PROFILE.fullName}. All Rights Reserved.
              </p>
              <nav
                aria-label="Footer navigation"
                className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-[12.5px] text-[#697586] dark:text-slate-400"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="hover:text-[#142238] dark:hover:text-white transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onManageResume}
                className="text-[12.5px] font-medium text-[#697586] hover:text-[#142238] dark:text-slate-400 dark:hover:text-white underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
              >
                Manage Resume PDF
              </button>

              <div className="flex items-center gap-3 text-[#697586] dark:text-slate-400">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="hover:text-[#142238] dark:hover:text-white transition-colors"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="hover:text-[#5277A5] dark:hover:text-[#A9C4E2] transition-colors"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Prajakta Khabule"
                  className="hover:text-[#142238] dark:hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={
                    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
                  }
                  className="hover:text-[#142238] dark:hover:text-white transition-colors cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
