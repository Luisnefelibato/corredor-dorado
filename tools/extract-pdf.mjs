import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PDFParse } from "pdf-parse";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pdfPath =
  process.argv[2] ||
  path.join(__dirname, "..", "..", "corredor_dorado_mundial_2026_20260409104923.pdf");

const dataBuffer = fs.readFileSync(pdfPath);
const parser = new PDFParse({ data: dataBuffer });
const result = await parser.getText();
await parser.destroy();
console.log(result.text);
console.error("\n--- META ---\npages:", result.total);
