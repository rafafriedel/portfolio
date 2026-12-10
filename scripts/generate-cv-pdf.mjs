/**
 * Generates the downloadable resumes in public/ from content/cv/*.txt.
 *
 * Source format (one item per line):
 *   # Name                 -> name (first line)
 *   lines after the name   -> header: first is the headline, then location/contact lines
 *   ## Section             -> section title with a rule
 *   ### Title              -> entry title (company — role, project)
 *   @ Text                 -> entry meta (period, location, short description)
 *   - Text                 -> bullet
 *   Key: value             -> labelled line (key in bold)
 *   anything else          -> paragraph
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const files = [
  { lang: "pt", title: "Currículo — Rafael Friedel" },
  { lang: "en", title: "Resume — Rafael Friedel" },
].map((file) => ({
  ...file,
  input: path.join(root, "content", "cv", `cv-rafael-friedel-${file.lang}.txt`),
  output: path.join(root, "public", `cv-rafael-friedel-${file.lang}.pdf`),
}));

const COLORS = {
  text: "#1f2937",
  muted: "#6b7280",
  accent: "#1d4ed8",
  rule: "#d1d5db",
};

const MARGIN = 38;

const linkFor = (value) => {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `mailto:${value}`;
  if (/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(value)) {
    return value.startsWith("http") ? value : `https://${value}`;
  }
  return null;
};

function render(file) {
  const lines = fs.readFileSync(file.input, "utf8").split(/\r?\n/);

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: MARGIN, left: MARGIN, right: MARGIN, bottom: 28 },
    info: { Title: file.title, Author: "Rafael Friedel" },
    lang: file.lang === "pt" ? "pt-BR" : "en",
  });
  doc.pipe(fs.createWriteStream(file.output));

  const width = doc.page.width - MARGIN * 2;
  const ensureSpace = (needed) => {
    if (doc.y + needed > doc.page.maxY()) doc.addPage();
  };

  let headerLine = -1; // -1: before name, 0..n: header lines, null: body

  for (const raw of lines) {
    const line = raw.trimEnd();

    if (line.startsWith("# ")) {
      doc.font("Helvetica-Bold").fontSize(20).fillColor(COLORS.text).text(line.slice(2));
      headerLine = 0;
      continue;
    }

    if (headerLine !== null && headerLine >= 0) {
      if (!line.trim()) {
        headerLine = null;
        doc.moveDown(0.5);
        continue;
      }
      if (headerLine === 0) {
        doc.moveDown(0.15).font("Helvetica").fontSize(12).fillColor(COLORS.accent).text(line);
        doc.moveDown(0.2);
      } else {
        const parts = line.split(" | ");
        doc.font("Helvetica").fontSize(9.5);
        parts.forEach((part, index) => {
          const isLast = index === parts.length - 1;
          const link = linkFor(part.trim());
          doc
            .fillColor(link ? COLORS.accent : COLORS.muted)
            .text(part, { continued: !isLast, link: link ?? null });
          if (!isLast) {
            doc.fillColor(COLORS.muted).text("  |  ", { continued: true, link: null });
          }
        });
      }
      headerLine += 1;
      continue;
    }

    if (!line.trim()) {
      doc.moveDown(0.2);
      continue;
    }

    if (line.startsWith("## ")) {
      ensureSpace(36);
      doc.moveDown(0.3);
      doc.font("Helvetica-Bold").fontSize(11).fillColor(COLORS.accent).text(line.slice(3), {
        characterSpacing: 0.6,
      });
      const y = doc.y + 2;
      doc.moveTo(MARGIN, y).lineTo(MARGIN + width, y).lineWidth(0.6).strokeColor(COLORS.rule).stroke();
      doc.y = y + 6;
      continue;
    }

    if (line.startsWith("### ")) {
      ensureSpace(50);
      doc.moveDown(0.15);
      doc.font("Helvetica-Bold").fontSize(10).fillColor(COLORS.text).text(line.slice(4));
      continue;
    }

    if (line.startsWith("@ ")) {
      const meta = line.slice(2);
      const link = linkFor(meta.trim());
      doc
        .font(link ? "Helvetica" : "Helvetica-Oblique")
        .fontSize(9.5)
        .fillColor(link ? COLORS.accent : COLORS.muted)
        .text(meta, { link: link ?? null });
      doc.moveDown(0.1);
      continue;
    }

    if (line.trim().startsWith("- ")) {
      const text = line.trim().slice(2);
      const indent = 12;
      doc.font("Helvetica").fontSize(9.5).fillColor(COLORS.text);
      ensureSpace(doc.heightOfString(text, { width: width - indent }) + 2);
      const y = doc.y;
      doc.text("•", MARGIN + 2, y);
      doc.text(text, MARGIN + indent, y, { width: width - indent, lineGap: 1 });
      doc.x = MARGIN;
      doc.moveDown(0.05);
      continue;
    }

    const labelled = line.match(/^([^:]{2,40}): (.+)$/);
    if (labelled && !line.startsWith("http")) {
      doc
        .font("Helvetica-Bold")
        .fontSize(9.5)
        .fillColor(COLORS.text)
        .text(`${labelled[1]}: `, { continued: true })
        .font("Helvetica")
        .text(labelled[2], { lineGap: 1 });
      doc.moveDown(0.1);
      continue;
    }

    doc.font("Helvetica").fontSize(9.5).fillColor(COLORS.text).text(line, {
      align: "justify",
      lineGap: 1.5,
    });
  }

  doc.end();
}

for (const file of files) {
  render(file);
  console.log(`Generated ${path.relative(root, file.output)}`);
}
