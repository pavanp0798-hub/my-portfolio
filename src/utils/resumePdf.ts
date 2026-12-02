import { jsPDF } from 'jspdf';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export const RESUME_FILENAME = 'Pavan_Kumar_Reddy_C_Resume.pdf';

/**
 * Generates a single-page A4 resume PDF using jsPDF with selectable vector text.
 */
export function buildResumePdf(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2; // 178mm

  // Normalize en-dash / em-dash for clean standard Helvetica PDF encoding
  const cleanText = (value: string) =>
    value.replace(/[\u2013\u2014]/g, '-');

  // Top Header Band (Dark Navy matching portfolio theme)
  doc.setFillColor(11, 17, 32); // #0B1120
  doc.rect(0, 0, pageWidth, 43, 'F');

  // Blue -> Violet accent bar under header
  doc.setFillColor(37, 99, 235); // #2563EB
  doc.rect(0, 43, pageWidth / 2, 1.2, 'F');
  doc.setFillColor(124, 58, 237); // #7C3AED
  doc.rect(pageWidth / 2, 43, pageWidth / 2, 1.2, 'F');

  // Header Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(255, 255, 255);
  doc.text(PROFILE.name.toUpperCase(), marginX, 14.5);

  // Header Role & University
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(147, 197, 253); // #93C5FD
  doc.text(
    `${PROFILE.role}  |  ${PROFILE.university}, Bengaluru`,
    marginX,
    21.5
  );

  // Contact Details
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225); // #CBD5E1
  doc.text(
    `Email: ${PROFILE.email}   |   Phone: +91 ${PROFILE.phone}   |   ${PROFILE.location}`,
    marginX,
    29
  );
  doc.text(
    `GitHub: github.com/pavanp0798-hub   |   LinkedIn: linkedin.com/in/pavan-c-916616384`,
    marginX,
    35
  );

  let y = 53;

  const drawSectionHeading = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(37, 99, 235); // #2563EB
    doc.text(title, marginX, y);
    y += 2;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5.5;
  };

  // 1. PROFILE
  drawSectionHeading('PROFILE');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85); // #334155
  const profileText = cleanText(PROFILE.aboutParagraphs.join(' '));
  const profileLines = doc.splitTextToSize(profileText, contentWidth);
  doc.text(profileLines, marginX, y, { lineHeightFactor: 1.35 });
  y += profileLines.length * 4.4 + 4.5;

  // 2. EDUCATION
  drawSectionHeading('EDUCATION');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42); // #0F172A
  doc.text(
    `${EDUCATION.degree} - ${EDUCATION.institution}, Bengaluru`,
    marginX,
    y
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Expected Graduation: ${EDUCATION.expectedGraduation}`,
    pageWidth - marginX,
    y,
    { align: 'right' }
  );
  y += 5;

  doc.setFontSize(9.2);
  doc.setTextColor(51, 65, 85);
  const eduDetail = `CGPA: ${EDUCATION.cgpa}   |   Coursework: ${EDUCATION.focusAreas.join(', ')}`;
  const eduLines = doc.splitTextToSize(eduDetail, contentWidth);
  doc.text(eduLines, marginX, y, { lineHeightFactor: 1.32 });
  y += eduLines.length * 4.2 + 4.5;

  // 3. TECHNICAL SKILLS
  drawSectionHeading('TECHNICAL SKILLS');
  for (const category of SKILL_CATEGORIES) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const label = `${category.title}:`;
    doc.text(label, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(category.skills.join(', '), marginX + 36, y);
    y += 5.3;
  }
  y += 3.5;

  // 4. PROJECTS
  drawSectionHeading('PROJECTS');
  for (const project of PROJECTS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(cleanText(project.title), marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(109, 40, 217); // #6D28D9 violet accent
    doc.text(project.technologies.join(' | '), pageWidth - marginX, y, {
      align: 'right',
    });
    y += 4.6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(51, 65, 85);
    const descLines = doc.splitTextToSize(
      cleanText(project.shortDescription),
      contentWidth
    );
    doc.text(descLines, marginX, y, { lineHeightFactor: 1.32 });
    y += descLines.length * 4.2 + 3.5;
  }
  y += 1.5;

  // 5. CERTIFICATIONS
  drawSectionHeading('CERTIFICATIONS');
  for (const cert of CERTIFICATIONS) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${cleanText(cert.title)} - ${cert.issuer}`, marginX, y);
    y += 4.3;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    const focusLines = doc.splitTextToSize(cleanText(cert.focus), contentWidth);
    doc.text(focusLines, marginX, y, { lineHeightFactor: 1.28 });
    y += focusLines.length * 3.9 + 2.8;
  }

  return doc;
}

/**
 * Triggers a genuine binary PDF download of Pavan_Kumar_Reddy_C_Resume.pdf.
 */
export function downloadResumePdf(): void {
  const doc = buildResumePdf();
  const pdfArrayBuffer = doc.output('arraybuffer');
  const blob = new Blob([pdfArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = RESUME_FILENAME;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Revoke asynchronously so browser download manager completes cleanly
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}
