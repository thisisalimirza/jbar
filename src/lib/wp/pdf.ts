// Positioned text extraction from PDFs (e.g. menu PDFs uploaded to WordPress media).
// Uses unpdf (serverless build of pdf.js). Returns null on any failure.

export type PdfTextItem = {
  str: string;
  x: number;
  y: number;
  width: number;
  fontSize: number;
  /** pdf.js font id; items sharing it use the same font face (useful to tell bold names from descriptions). */
  font: string;
};

export async function pdfTextItems(data: Uint8Array, pageNumber = 1): Promise<PdfTextItem[] | null> {
  try {
    const { getDocumentProxy } = await import("unpdf");
    const doc = await getDocumentProxy(data);
    if (pageNumber > doc.numPages) return null;
    const page = await doc.getPage(pageNumber);
    const tc = await page.getTextContent();
    const out: PdfTextItem[] = [];
    for (const it of tc.items as Array<{ str?: string; transform?: number[]; width?: number; fontName?: string }>) {
      if (!it.str || !it.str.trim() || !it.transform) continue;
      out.push({
        str: it.str.replace(/\s+/g, " ").trim(),
        x: it.transform[4],
        y: it.transform[5],
        width: it.width ?? 0,
        fontSize: Math.hypot(it.transform[0], it.transform[1]),
        font: it.fontName ?? "",
      });
    }
    return out;
  } catch {
    return null;
  }
}

export type PdfLine = { y: number; items: PdfTextItem[]; text: string };

/** Group items into visual lines (same baseline within tolerance), each sorted left to right, lines top to bottom. */
export function groupLines(items: PdfTextItem[], tolerance = 2.5): PdfLine[] {
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const lines: PdfLine[] = [];
  for (const it of sorted) {
    const line = lines.find((l) => Math.abs(l.y - it.y) <= tolerance);
    if (line) line.items.push(it);
    else lines.push({ y: it.y, items: [it], text: "" });
  }
  for (const l of lines) {
    l.items.sort((a, b) => a.x - b.x);
    l.text = l.items.map((i) => i.str).join(" ").replace(/\s+/g, " ").trim();
  }
  return lines.sort((a, b) => b.y - a.y);
}
