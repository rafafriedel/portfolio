import fs from "node:fs";
import path from "node:path";
import PDFDocument from "pdfkit";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");

const files = [
  {
    input: path.join(root, "public", "cv-rafael-friedel-pt.txt"),
    output: path.join(root, "public", "cv-rafael-friedel-pt.pdf"),
  },
  {
    input: path.join(root, "public", "cv-rafael-friedel-en.txt"),
    output: path.join(root, "public", "cv-rafael-friedel-en.pdf"),
  },
];

for (const file of files) {
  const raw = fs.readFileSync(file.input, "utf8");
  const lines = raw.split(/\r?\n/);

  const doc = new PDFDocument({
    size: "A4",
    margin: 48,
    info: {
      Title: path.basename(file.output),
      Author: "Rafael Friedel",
    },
  });

  const stream = fs.createWriteStream(file.output);
  doc.pipe(stream);

  for (const line of lines) {
    if (!line.trim()) {
      doc.moveDown(0.5);
      continue;
    }

    const isHeader = /^[A-ZÀ-ÖØ-Ý\s&|/-]+$/.test(line) && !line.trim().startsWith("-");
    const isList = line.trim().startsWith("-");

    if (isHeader) {
      doc.font("Helvetica-Bold").fontSize(12).text(line, { align: "left" });
      doc.moveDown(0.2);
      continue;
    }

    if (isList) {
      doc
        .font("Helvetica")
        .fontSize(10.5)
        .text(`• ${line.trim().slice(1).trim()}`, {
          indent: 10,
          align: "left",
        });
      continue;
    }

    doc.font("Helvetica").fontSize(10.5).text(line, { align: "left" });
  }

  doc.end();
}
