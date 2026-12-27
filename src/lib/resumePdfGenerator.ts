import { jsPDF } from 'jspdf';
import { RESUME_DATA } from '../data/portfolioData';

/**
 * Generates an ATS-friendly, single-page A4 vector PDF modeled on the
 * clean academic/engineering resume layout of the reference PDF.
 * Uses built-in Helvetica for universal ATS text extraction and embeds
 * clickable hyperlinks for email, LinkedIn, GitHub, and any project repos
 * actually linked by the user (zero fabricated links).
 */
export function generateAtsResumePdf(projectLinks: Record<string, string>): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 595.28 pt
  const pageHeight = doc.internal.pageSize.getHeight(); // 841.89 pt
  const marginX = 40;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 36;

  // Color palette matching the clean deep-navy corporate reference
  const NAVY: [number, number, number] = [20, 34, 56]; // #142238
  const SECTION_BLUE: [number, number, number] = [28, 69, 117]; // #1C4575
  const BODY: [number, number, number] = [38, 52, 69]; // #263445
  const MUTED: [number, number, number] = [85, 98, 116]; // #556274
  const LINK_BLUE: [number, number, number] = [29, 78, 137]; // #1D4E89

  // Sanitize special dashes/apostrophes for standard Helvetica PDF glyph table
  const cleanText = (text: string) =>
    text
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"');

  let y = 34;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 34;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(24);
    y += 8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...SECTION_BLUE);
    doc.text(title.toUpperCase(), marginX, y);
    y += 3.2;
    doc.setDrawColor(...SECTION_BLUE);
    doc.setLineWidth(0.95);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 11.2;
  };

  // --- HEADER ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(...NAVY);
  doc.text(RESUME_DATA.fullName.toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 14;

  // Centered contact line with real clickable links
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  const sep = '  |  ';
  const parts: Array<{ label: string; url?: string; isLink?: boolean }> = [
    { label: RESUME_DATA.location },
    { label: RESUME_DATA.email, url: `mailto:${RESUME_DATA.email}`, isLink: true },
    { label: 'LinkedIn', url: RESUME_DATA.linkedinUrl, isLink: true },
    { label: 'GitHub', url: RESUME_DATA.githubUrl, isLink: true },
  ];

  const sepWidth = doc.getTextWidth(sep);
  const totalWidth =
    parts.reduce((acc, part) => acc + doc.getTextWidth(part.label), 0) +
    sepWidth * (parts.length - 1);

  let cursorX = (pageWidth - totalWidth) / 2;
  parts.forEach((part, idx) => {
    if (part.isLink && part.url) {
      doc.setTextColor(...LINK_BLUE);
      doc.textWithLink(part.label, cursorX, y, { url: part.url });
      const w = doc.getTextWidth(part.label);
      doc.setDrawColor(...LINK_BLUE);
      doc.setLineWidth(0.45);
      doc.line(cursorX, y + 1.4, cursorX + w, y + 1.4);
      cursorX += w;
    } else {
      doc.setTextColor(...BODY);
      doc.text(part.label, cursorX, y);
      cursorX += doc.getTextWidth(part.label);
    }

    if (idx < parts.length - 1) {
      doc.setTextColor(...MUTED);
      doc.text(sep, cursorX, y);
      cursorX += sepWidth;
    }
  });
  y += 7;

  // --- CAREER OBJECTIVE ---
  drawSectionHeader('Career Objective');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...BODY);
  const objLines = doc.splitTextToSize(cleanText(RESUME_DATA.careerObjective), contentWidth);
  doc.text(objLines, marginX, y, { lineHeightFactor: 1.24 });
  y += objLines.length * 10.5 + 1;

  // --- TECHNICAL SKILLS ---
  drawSectionHeader('Technical Skills');
  doc.setFontSize(8.3);
  RESUME_DATA.skills.forEach((row) => {
    const label = `${row.label}: `;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...NAVY);
    const labelWidth = doc.getTextWidth(label);
    doc.setFont('helvetica', 'normal');
    const itemLines = doc.splitTextToSize(cleanText(row.items), contentWidth - labelWidth);
    ensureSpace(itemLines.length * 10.4);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...NAVY);
    doc.text(label, marginX, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...BODY);
    doc.text(itemLines, marginX + labelWidth, y, { lineHeightFactor: 1.2 });
    y += itemLines.length * 10.4 + 0.8;
  });

  // --- PROJECTS ---
  drawSectionHeader('Projects');
  RESUME_DATA.projects.forEach((project) => {
    const repoUrl = projectLinks[project.id];
    const descLines = doc.splitTextToSize(cleanText(project.description), contentWidth - 10);
    const stackLines = doc.splitTextToSize(
      `Stack: ${cleanText(project.stack)}`,
      contentWidth
    );
    ensureSpace(20 + stackLines.length * 9.2 + descLines.length * 9.8);

    // Project Title (+ optional real GitHub link)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.7);
    doc.setTextColor(...NAVY);
    const titleText = cleanText(project.title);
    doc.text(titleText, marginX, y);

    if (repoUrl) {
      const titleW = doc.getTextWidth(titleText);
      const divider = '  |  ';
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.0);
      doc.setTextColor(...MUTED);
      doc.text(divider, marginX + titleW, y);
      const divW = doc.getTextWidth(divider);
      const linkLabel = 'GitHub';
      doc.setTextColor(...LINK_BLUE);
      doc.textWithLink(linkLabel, marginX + titleW + divW, y, { url: repoUrl });
      const lw = doc.getTextWidth(linkLabel);
      doc.setDrawColor(...LINK_BLUE);
      doc.setLineWidth(0.45);
      doc.line(marginX + titleW + divW, y + 1.2, marginX + titleW + divW + lw, y + 1.2);
    }
    y += 9.8;

    // Italic stack line
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.7);
    doc.setTextColor(...MUTED);
    doc.text(stackLines, marginX, y, { lineHeightFactor: 1.18 });
    y += stackLines.length * 9.2 + 0.6;

    // Description bullet
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...BODY);
    doc.text('\u2022', marginX + 2, y);
    doc.text(descLines, marginX + 10, y, { lineHeightFactor: 1.2 });
    y += descLines.length * 9.6 + 4.0;
  });

  // --- EDUCATION ---
  drawSectionHeader('Education');
  RESUME_DATA.education.forEach((edu) => {
    ensureSpace(edu.institution ? 22 : 12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...NAVY);
    doc.text(cleanText(edu.title), marginX, y);

    if (edu.period) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.0);
      doc.setTextColor(...MUTED);
      doc.text(cleanText(edu.period), pageWidth - marginX, y, { align: 'right' });
    }
    y += 9.8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.0);
    doc.setTextColor(...BODY);
    doc.text(cleanText(edu.institution), marginX, y);
    y += 11.2;
  });

  // --- CERTIFICATIONS ---
  drawSectionHeader('Certifications');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(...BODY);
  RESUME_DATA.certifications.forEach((cert) => {
    const lines = doc.splitTextToSize(cleanText(cert), contentWidth - 10);
    ensureSpace(lines.length * 10);
    doc.text('\u2022', marginX + 2, y);
    doc.text(lines, marginX + 10, y, { lineHeightFactor: 1.18 });
    y += lines.length * 10 + 1.0;
  });

  // --- ACHIEVEMENTS ---
  drawSectionHeader('Achievements');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(...BODY);
  RESUME_DATA.achievements.forEach((achievement) => {
    const lines = doc.splitTextToSize(cleanText(achievement), contentWidth - 10);
    ensureSpace(lines.length * 10);
    doc.text('\u2022', marginX + 2, y);
    doc.text(lines, marginX + 10, y, { lineHeightFactor: 1.18 });
    y += lines.length * 10 + 1.0;
  });

  // --- HACKATHONS & TECHNICAL PARTICIPATION ---
  drawSectionHeader('Hackathons & Technical Participation');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(...BODY);
  RESUME_DATA.hackathons.forEach((entry) => {
    const lines = doc.splitTextToSize(cleanText(entry), contentWidth - 10);
    ensureSpace(lines.length * 10);
    doc.text('\u2022', marginX + 2, y);
    doc.text(lines, marginX + 10, y, { lineHeightFactor: 1.18 });
    y += lines.length * 10 + 1.0;
  });

  // --- LEADERSHIP & RESPONSIBILITIES ---
  drawSectionHeader('Leadership & Responsibilities');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(...BODY);
  RESUME_DATA.leadership.forEach((entry) => {
    const lines = doc.splitTextToSize(cleanText(entry), contentWidth - 10);
    ensureSpace(lines.length * 10);
    doc.text('\u2022', marginX + 2, y);
    doc.text(lines, marginX + 10, y, { lineHeightFactor: 1.18 });
    y += lines.length * 10 + 1.0;
  });

  doc.save('Prajakta_Khabule_Resume.pdf');
}
