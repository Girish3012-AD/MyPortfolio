import { jsPDF } from "jspdf";
import {
  FEATURED_PROJECTS,
  PROFILE_LINKS,
  SITE_PROFILE,
  SKILLS_GROUPS,
} from "../data/portfolio";

export function downloadSummaryPdf(): void {
  const doc = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Header band
  doc.setFont("times", "bold");
  doc.setFontSize(22);
  doc.setTextColor(26, 30, 35);
  doc.text(SITE_PROFILE.name, margin, y);

  y += 6.5;
  doc.setFont("courier", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(92, 45, 18);
  doc.text(`${SITE_PROFILE.tagline}  |  ${SITE_PROFILE.role}`, margin, y);

  y += 5;
  doc.setFont("times", "normal");
  doc.setFontSize(9.2);
  doc.setTextColor(60, 65, 72);
  doc.text(
    `${SITE_PROFILE.email}  ·  ${SITE_PROFILE.location}`,
    margin,
    y
  );

  y += 4.5;
  doc.text(SITE_PROFILE.status, margin, y);

  y += 3.5;
  doc.setDrawColor(26, 30, 35);
  doc.setLineWidth(0.6);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  const drawSectionHeading = (title: string) => {
    doc.setFont("courier", "bold");
    doc.setFontSize(9);
    doc.setTextColor(92, 45, 18);
    doc.text(title.toUpperCase(), margin, y);
    y += 1.8;
    doc.setDrawColor(190, 185, 174);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageWidth - margin, y);
    y += 5;
    doc.setTextColor(26, 30, 35);
  };

  // Summary
  drawSectionHeading("Summary");
  doc.setFont("times", "normal");
  doc.setFontSize(10.2);
  const bioLines = doc.splitTextToSize(SITE_PROFILE.bio, contentWidth) as string[];
  doc.text(bioLines, margin, y);
  y += bioLines.length * 4.7 + 4.5;

  // Education
  drawSectionHeading("Education");
  doc.setFont("times", "bold");
  doc.setFontSize(10.2);
  doc.text(`${SITE_PROFILE.degree} — ${SITE_PROFILE.institution}`, margin, y);
  doc.setFont("times", "normal");
  doc.text(SITE_PROFILE.gradYears, pageWidth - margin, y, { align: "right" });
  y += 8;

  // Featured Projects (Top 4)
  drawSectionHeading("Featured Projects");
  for (const project of FEATURED_PROJECTS) {
    doc.setFont("times", "bold");
    doc.setFontSize(10.8);
    doc.setTextColor(26, 30, 35);
    const titleText = project.year ? `${project.title} (${project.year})` : project.title;
    doc.text(titleText, margin, y);

    doc.setFont("courier", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(92, 45, 18);
    doc.text(project.headlineMetric, pageWidth - margin, y, { align: "right" });
    y += 4.6;

    doc.setFont("times", "normal");
    doc.setFontSize(9.6);
    doc.setTextColor(40, 44, 50);
    const summaryLines = doc.splitTextToSize(project.summary, contentWidth) as string[];
    doc.text(summaryLines, margin, y);
    y += summaryLines.length * 4.2 + 0.6;

    doc.setFont("courier", "normal");
    doc.setFontSize(8);
    doc.setTextColor(80, 85, 92);
    const metaLine = project.repoUrl
      ? `Stack: ${project.tags.join(", ")}  |  Repo: ${project.repoUrl}`
      : `Stack: ${project.tags.join(", ")}`;
    doc.text(metaLine, margin, y);
    y += 6.8;
  }

  y += 1.5;

  // Core Skills
  drawSectionHeading("Core Technical Skills");
  doc.setFontSize(9.4);
  for (const group of SKILLS_GROUPS) {
    doc.setFont("times", "bold");
    doc.setTextColor(26, 30, 35);
    const prefix = `${group.title}: `;
    doc.text(prefix, margin, y);
    const prefixWidth = doc.getTextWidth(prefix);
    doc.setFont("times", "normal");
    doc.setTextColor(50, 54, 60);
    const lines = doc.splitTextToSize(group.items.join(", "), contentWidth - prefixWidth) as string[];
    doc.text(lines, margin + prefixWidth, y);
    y += lines.length * 4.6 + 1.2;
  }

  y += 4;

  // Links
  drawSectionHeading("Links");
  doc.setFont("times", "normal");
  doc.setFontSize(9);
  const halfWidth = contentWidth / 2;
  PROFILE_LINKS.forEach((link, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = margin + col * halfWidth;
    const rowY = y + row * 5.2;
    doc.setFont("times", "bold");
    doc.setTextColor(26, 30, 35);
    doc.text(`${link.label}: `, x, rowY);
    const lw = doc.getTextWidth(`${link.label}: `);
    doc.setFont("times", "normal");
    doc.setTextColor(40, 44, 50);
    doc.textWithLink(link.handle, x + lw, rowY, { url: link.url });
  });

  doc.save("Girish-Mahajan-Data-Analyst-Summary.pdf");
}
