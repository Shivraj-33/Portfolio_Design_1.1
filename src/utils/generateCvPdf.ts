import { jsPDF } from 'jspdf';
import { profileData } from '../data/profile';
import { educationTimeline } from '../data/education';
import { leadershipExperience, phdGuidanceRecords } from '../data/experience';
import { publicationsCatalog } from '../data/publications';
import { achievementsList } from '../data/achievements';

export function generateAcademicCvPdf(): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let y = 20;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 18) {
      doc.addPage();
      y = 20;
    }
  };

  const addWrappedText = (
    text: string,
    x: number,
    maxWidth: number,
    lineHeight: number,
    fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
    fontSize = 10,
    color: [number, number, number] = [37, 40, 45]
  ) => {
    doc.setFont('times', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    lines.forEach((line) => {
      ensureSpace(lineHeight + 2);
      doc.text(line, x, y);
      y += lineHeight;
    });
  };

  const addSectionHeader = (title: string) => {
    ensureSpace(14);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(29, 78, 216); // Cobalt
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(2, 132, 199); // Azure
    doc.setLineWidth(0.45);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 6;
  };

  // Document Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(82, 96, 113);
  doc.text('CURRICULUM VITAE  ·  EXECUTIVE ACADEMIC DOSSIER', marginX, y);
  y += 7;

  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(11, 17, 32); // Midnight
  doc.text(profileData.fullName, marginX, y);
  y += 6.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(29, 78, 216);
  doc.text(`${profileData.primaryDesignation} — ${profileData.primaryInstitution}`, marginX, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(82, 96, 113);
  const contactLine = `${profileData.institutionLocation}  ·  ${profileData.contact.officialEmail.value}  ·  ${profileData.contact.officePhone.value}`;
  doc.text(contactLine, marginX, y);
  y += 4;

  doc.setDrawColor(29, 78, 216);
  doc.setLineWidth(0.8);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 6;

  // Executive Summary
  addWrappedText(profileData.heroSummary, marginX, contentWidth, 4.8, 'normal', 10);
  y += 2;

  // Academic Qualifications
  addSectionHeader('Academic Qualifications');
  educationTimeline.forEach((edu) => {
    ensureSpace(12);
    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(20, 36, 58);
    doc.text(`${edu.degree} (${edu.specialization})`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(38, 63, 53);
    doc.text(edu.period, pageWidth - marginX, y, { align: 'right' });
    y += 4.5;

    addWrappedText(edu.institution, marginX, contentWidth, 4.4, 'italic', 9.5, [104, 113, 124]);
    y += 1.5;
  });

  // Institutional Leadership & Experience
  addSectionHeader('Institutional Leadership & Experience');
  leadershipExperience.forEach((role) => {
    ensureSpace(18);
    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(20, 36, 58);
    doc.text(role.position, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(38, 63, 53);
    doc.text(role.duration, pageWidth - marginX, y, { align: 'right' });
    y += 4.5;

    addWrappedText(
      `${role.organization} · ${role.location}`,
      marginX,
      contentWidth,
      4.4,
      'italic',
      9.5,
      [104, 113, 124]
    );

    role.responsibilities.slice(0, 2).forEach((item) => {
      addWrappedText(`•  ${item}`, marginX + 3, contentWidth - 3, 4.4, 'normal', 9.2);
    });
    y += 2;
  });

  // Doctoral Research Supervision
  addSectionHeader('Doctoral Research Supervision');
  phdGuidanceRecords.forEach((scholar) => {
    ensureSpace(12);
    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(20, 36, 58);
    doc.text(scholar.scholarName, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(38, 63, 53);
    doc.text(`${scholar.status} · ${scholar.yearOrStage}`, pageWidth - marginX, y, {
      align: 'right',
    });
    y += 4.4;

    addWrappedText(
      `${scholar.topic} (${scholar.researchArea})`,
      marginX + 3,
      contentWidth - 3,
      4.3,
      'normal',
      9.2,
      [75, 85, 99]
    );
    y += 1.5;
  });

  // Selected Publications
  addSectionHeader('Selected Publications');
  publicationsCatalog.slice(0, 6).forEach((pub) => {
    ensureSpace(12);
    addWrappedText(
      `${pub.title} (${pub.year}) — ${pub.authors}`,
      marginX,
      contentWidth,
      4.5,
      'bold',
      9.8,
      [20, 36, 58]
    );
    addWrappedText(
      `${pub.category} · ${pub.venue} · ${pub.identifierLabel}: ${pub.identifierValue}`,
      marginX + 3,
      contentWidth - 3,
      4.2,
      'normal',
      8.8,
      [104, 113, 124]
    );
    y += 1.5;
  });

  // Key Honors & Recognitions
  addSectionHeader('Selected Recognitions & Institutional Service');
  achievementsList.slice(0, 4).forEach((ach) => {
    ensureSpace(10);
    addWrappedText(
      `${ach.title} (${ach.year}) — ${ach.institution}`,
      marginX,
      contentWidth,
      4.4,
      'normal',
      9.5,
      [37, 40, 45]
    );
    y += 1;
  });

  // Add subtle footer with page numbers on every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(220, 215, 204);
    doc.setLineWidth(0.3);
    doc.line(marginX, pageHeight - 13, pageWidth - marginX, pageHeight - 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(104, 113, 124);
    doc.text(
      `${profileData.fullName} · Academic Curriculum Vitae (Sample Portfolio Template)`,
      marginX,
      pageHeight - 8
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - marginX, pageHeight - 8, {
      align: 'right',
    });
  }

  const filename = 'Prof_Dr_Arvind_K_Sharma_Academic_CV.pdf';
  doc.save(filename);
  return filename;
}
