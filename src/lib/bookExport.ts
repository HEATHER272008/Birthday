// Generates a printable "book" PDF of the whole site.
// Uses jsPDF on the client. All assets are imported as URLs and
// converted to base64 data URLs so they embed reliably.
//
// IMPORTANT: All editorial content (letter text, friend messages,
// traits, gallery captions, song list, wishes) is read from
// `src/lib/content.ts` — the same source the on-screen scenes use.
// Edit that file once and BOTH the website and the book update.

import { jsPDF } from "jspdf";
import { getAllSongsFromDB } from "@/lib/songStore";
import { getVoice } from "@/lib/voiceStore";
import { getContent } from "@/lib/contentStore";
import { SEED_SONGS } from "@/lib/content";


// ---------- helpers ----------

/**
 * jsPDF's built-in fonts (Times/Helvetica) only support WinAnsi.
 * Strip emoji and replace common Unicode punctuation with ASCII so
 * messages render cleanly instead of as garbled "&c&o&l&f..." sequences.
 */
function sanitizeForPDF(s: string): string {
  return s
    // smart quotes -> straight
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    // dashes / ellipsis
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    // bullets / misc punctuation
    .replace(/[\u2022\u00B7]/g, "*")
    // strip emoji and other non-WinAnsi symbols
    // (keep ASCII + common Latin-1 accented chars)
    .replace(/[^\x09\x0A\x0D\x20-\x7E\u00A0-\u00FF]/g, "")
    // collapse whitespace left behind
    .replace(/[ \t]+/g, " ")
    .replace(/ +([.,!?;:])/g, "$1")
    .trim();
}

async function urlToDataURL(url: string): Promise<string> {
  const res = await fetch(url);
  const blob = await res.blob();
  return await new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result as string);
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(blob);
  });
}

async function blobToDataURL(blob: Blob): Promise<string> {
  return await new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(fr.result as string);
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(blob);
  });
}

// ---------- PDF builder ----------

// Page geometry: A5 portrait (148 x 210 mm) — book-like
const PAGE_W = 148;
const PAGE_H = 210;
const M = 16; // margin

// Palette (RGB)
const COLOR_BG: [number, number, number] = [18, 14, 24];          // deep plum-night
const COLOR_GOLD: [number, number, number] = [212, 175, 110];
const COLOR_GOLD_SOFT: [number, number, number] = [232, 210, 170];
const COLOR_TEXT: [number, number, number] = [240, 232, 220];
const COLOR_MUTED: [number, number, number] = [180, 168, 196];
const COLOR_CHERRY: [number, number, number] = [186, 50, 60];      // ripe cherry red
const COLOR_CHERRY_SOFT: [number, number, number] = [220, 110, 120];
const COLOR_LEAF: [number, number, number] = [120, 140, 80];
const COLOR_STEM: [number, number, number] = [130, 110, 70];

function fillBackground(doc: jsPDF) {
  doc.setFillColor(...COLOR_BG);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");
}

function drawFrame(doc: jsPDF) {
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.3);
  doc.rect(M - 6, M - 6, PAGE_W - 2 * (M - 6), PAGE_H - 2 * (M - 6));
  doc.setLineWidth(0.1);
  doc.rect(M - 4, M - 4, PAGE_W - 2 * (M - 4), PAGE_H - 2 * (M - 4));
}

/**
 * Draw a small cherry ornament centered at (cx, cy).
 * `s` is the overall scale in mm (radius of one cherry).
 */
function drawCherry(doc: jsPDF, cx: number, cy: number, s = 2.4) {
  // stems meeting at a point above
  const topX = cx;
  const topY = cy - s * 3.2;
  doc.setDrawColor(...COLOR_STEM);
  doc.setLineWidth(0.35);
  // left stem
  doc.lines(
    [[-s * 0.6, s * 0.8], [-s * 0.4, s * 1.2], [-s * 0.2, s * 1.0]],
    topX, topY, [1, 1], "S",
  );
  // right stem
  doc.lines(
    [[s * 0.6, s * 0.8], [s * 0.4, s * 1.2], [s * 0.2, s * 1.0]],
    topX, topY, [1, 1], "S",
  );
  // leaf
  doc.setFillColor(...COLOR_LEAF);
  doc.ellipse(topX + s * 1.4, topY + s * 0.2, s * 1.2, s * 0.55, "F");
  // cherries
  doc.setFillColor(...COLOR_CHERRY);
  doc.circle(cx - s * 1.6, cy + s * 0.4, s, "F");
  doc.circle(cx + s * 1.6, cy + s * 0.6, s, "F");
  // highlights
  doc.setFillColor(...COLOR_CHERRY_SOFT);
  doc.ellipse(cx - s * 1.9, cy + s * 0.05, s * 0.35, s * 0.22, "F");
  doc.ellipse(cx + s * 1.3, cy + s * 0.25, s * 0.35, s * 0.22, "F");
}

function drawPageNumber(doc: jsPDF, n: number) {
  doc.setFont("times", "italic");
  doc.setFontSize(9);
  doc.setTextColor(...COLOR_MUTED);
  doc.text(`— ${n} —`, PAGE_W / 2, PAGE_H - 8, { align: "center" });
}

function newPage(doc: jsPDF, pageNumber: number, withFrame = true) {
  doc.addPage();
  fillBackground(doc);
  if (withFrame) drawFrame(doc);
  drawPageNumber(doc, pageNumber);
}

function chapterHeader(doc: jsPDF, eyebrow: string, title: string) {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_MUTED);
  doc.text(eyebrow.toUpperCase().split("").join(" "), PAGE_W / 2, M + 6, { align: "center" });

  doc.setFont("times", "italic");
  doc.setFontSize(28);
  doc.setTextColor(...COLOR_GOLD);
  doc.text(title, PAGE_W / 2, M + 22, { align: "center" });

  // ornament — gold rule + tiny cherry centerpiece
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.2);
  doc.line(PAGE_W / 2 - 18, M + 30, PAGE_W / 2 - 6, M + 30);
  doc.line(PAGE_W / 2 + 6, M + 30, PAGE_W / 2 + 18, M + 30);
  drawCherry(doc, PAGE_W / 2, M + 30, 1.4);
}

function paragraphBlock(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxW: number,
  opts: { font?: "times" | "helvetica"; style?: "normal" | "italic" | "bold"; size?: number; color?: [number, number, number]; lineHeight?: number; align?: "left" | "center" | "right" } = {},
): number {
  const font = opts.font ?? "times";
  const style = opts.style ?? "normal";
  const size = opts.size ?? 11;
  const color = opts.color ?? COLOR_TEXT;
  const lh = opts.lineHeight ?? size * 0.55;
  const align = opts.align ?? "left";

  doc.setFont(font, style);
  doc.setFontSize(size);
  doc.setTextColor(...color);
  const lines = doc.splitTextToSize(sanitizeForPDF(text), maxW) as string[];
  const tx = align === "center" ? x + maxW / 2 : align === "right" ? x + maxW : x;
  lines.forEach((ln, i) => {
    doc.text(ln, tx, y + i * lh, { align });
  });
  return y + lines.length * lh;
}

// ---------- main export ----------

export async function generateBookPDF(extraWishes: string[] = []): Promise<void> {
  const doc = new jsPDF({ unit: "mm", format: [PAGE_W, PAGE_H], orientation: "portrait" });

  // Always re-read content from the editable store so the PDF stays in sync
  // with whatever the user edited in /editor (or in content.ts).
  const { LETTER, TRAITS, FRIENDS, HIGHLIGHTS, GALLERY, SEED_WISHES } = getContent();

  // Preload every memory image used by the gallery and highlights.
  // Building the set from the shared content means the book stays
  // in sync if images are added/removed in `src/lib/content.ts`.
  const allImageUrls = Array.from(
    new Set<string>([
      ...GALLERY.map((g) => g.src),
      ...HIGHLIGHTS.map((h) => h.img),
    ]),
  );
  const imgMap: Record<string, string> = {};
  await Promise.all(
    allImageUrls.map(async (url) => {
      imgMap[url] = await urlToDataURL(url);
    }),
  );

  // Songs from IndexedDB (user uploaded)
  let userSongs: { title: string; artist: string; note: string; cover?: string }[] = [];
  try {
    const stored = await getAllSongsFromDB();
    userSongs = await Promise.all(
      stored.map(async (s) => ({
        title: s.title,
        artist: s.artist,
        note: s.note,
        cover: s.cover ? await blobToDataURL(s.cover) : undefined,
      })),
    );
  } catch {
    /* ignore — IndexedDB may be unavailable */
  }

  let pageNum = 1;

  // ===== Cover (page 1) =====
  fillBackground(doc);
  drawFrame(doc);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("A   K E E P S A K E   B O O K", PAGE_W / 2, M + 14, { align: "center" });

  doc.setFont("times", "italic");
  doc.setFontSize(34);
  doc.setTextColor(...COLOR_GOLD);
  doc.text("A Letter", PAGE_W / 2, PAGE_H / 2 - 18, { align: "center" });
  doc.text("for Angela", PAGE_W / 2, PAGE_H / 2 - 4, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...COLOR_GOLD_SOFT);
  doc.text("HAPPY EIGHTEENTH", PAGE_W / 2, PAGE_H / 2 + 8, { align: "center" });

  // Cherry ornament — replaces the heart, since cherries are her thing
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.3);
  doc.line(PAGE_W / 2 - 24, PAGE_H / 2 + 20, PAGE_W / 2 - 9, PAGE_H / 2 + 20);
  doc.line(PAGE_W / 2 + 9, PAGE_H / 2 + 20, PAGE_W / 2 + 24, PAGE_H / 2 + 20);
  drawCherry(doc, PAGE_W / 2, PAGE_H / 2 + 20, 2.2);

  // Tiny corner cherries on the cover
  drawCherry(doc, M + 4, M + 4, 1.6);
  drawCherry(doc, PAGE_W - M - 4, PAGE_H - M - 6, 1.6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("MAY  ·  03  ·  2026", PAGE_W / 2, PAGE_H - 24, { align: "center" });
  doc.setFont("times", "italic");
  doc.setFontSize(9);
  doc.text("printed with love", PAGE_W / 2, PAGE_H - 16, { align: "center" });

  // ===== Dedication (page 2) =====
  newPage(doc, ++pageNum);
  doc.setFont("times", "italic");
  doc.setFontSize(13);
  doc.setTextColor(...COLOR_GOLD_SOFT);
  let y = PAGE_H / 2 - 20;
  y = paragraphBlock(
    doc,
    "For Angela —\nthe soft place so many of us land.\nMay this little book outlast every screen,\nand sit on your shelf the way you sit in our hearts.",
    M, y, PAGE_W - 2 * M,
    { font: "times", style: "italic", size: 13, color: COLOR_GOLD_SOFT, align: "center", lineHeight: 7 },
  );

  // ===== Table of Contents =====
  newPage(doc, ++pageNum);
  chapterHeader(doc, "contents", "Inside");
  const toc = [
    "I.    A Letter to You",
    "II.   Eighteen Years of Being You",
    "III.  Messages from Your Friends",
    "IV.   A Gallery of You",
    "V.    Moments I Keep",
    "VI.   The Soundtrack",
    "VII.  A Jar of Wishes",
    "VIII. Thank You, Angela",
  ];
  doc.setFont("times", "normal");
  doc.setFontSize(12);
  doc.setTextColor(...COLOR_TEXT);
  let ty = M + 50;
  toc.forEach((line) => {
    doc.text(line, PAGE_W / 2, ty, { align: "center" });
    ty += 9;
  });

  // ===== Chapter I — Letter =====
  newPage(doc, ++pageNum);
  chapterHeader(doc, "chapter one", "A Letter to You");
  let cy = M + 44;
  doc.setFont("times", "italic");
  doc.setFontSize(16);
  doc.setTextColor(...COLOR_GOLD);
  doc.text(LETTER.greeting, M, cy);
  cy += 10;
  for (const para of LETTER.body) {
    cy = paragraphBlock(doc, para, M, cy, PAGE_W - 2 * M, { size: 11, lineHeight: 6 });
    cy += 4;
    if (cy > PAGE_H - 30) {
      newPage(doc, ++pageNum);
      cy = M + 10;
    }
  }
  cy += 6;
  doc.setFont("times", "italic");
  doc.setFontSize(13);
  doc.setTextColor(...COLOR_GOLD);
  doc.text(LETTER.signoff, M, cy);
  doc.text(LETTER.signature, M, cy + 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_MUTED);
  doc.text(LETTER.date, M, cy + 18);

  // ===== Chapter II — About You =====
  newPage(doc, ++pageNum);
  chapterHeader(doc, "chapter two", "Eighteen Years");
  let ay = M + 46;
  for (const t of TRAITS) {
    if (ay > PAGE_H - 30) {
      newPage(doc, ++pageNum);
      ay = M + 10;
    }
    doc.setFont("times", "italic");
    doc.setFontSize(20);
    doc.setTextColor(...COLOR_GOLD);
    doc.text(t.word, M, ay);
    ay = paragraphBlock(doc, t.desc, M, ay + 5, PAGE_W - 2 * M, { size: 10, color: COLOR_TEXT, lineHeight: 5 });
    ay += 6;
    // ornament line
    doc.setDrawColor(...COLOR_GOLD);
    doc.setLineWidth(0.1);
    doc.line(M, ay, M + 20, ay);
    ay += 8;
  }

  // ===== Chapter III — Friends =====
  // Pack as many messages per page as will fit so we don't waste paper.
  newPage(doc, ++pageNum);
  chapterHeader(doc, "chapter three", "From Your Friends");
  let fy = M + 50;
  const FRIEND_BOTTOM = PAGE_H - 18; // keep clear of page number
  const FRIEND_LH = 5.6;
  const COL_W = PAGE_W - 2 * M;

  for (let i = 0; i < FRIENDS.length; i++) {
    const f = FRIENDS[i];

    // Pre-measure how tall this entry will be
    doc.setFont("times", "italic");
    doc.setFontSize(11);
    const messageLines = doc.splitTextToSize(
      `"${sanitizeForPDF(f.message)}"`,
      COL_W,
    ) as string[];
    // header (8pt eyebrow) + name (16pt) + gap + message + bottom gap
    const entryH = 4 + 8 + messageLines.length * FRIEND_LH + 8;

    if (fy + entryH > FRIEND_BOTTOM) {
      newPage(doc, ++pageNum);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...COLOR_MUTED);
      doc.text("F R O M   Y O U R   F R I E N D S", PAGE_W / 2, M + 6, { align: "center" });
      fy = M + 18;
    }

    // Eyebrow
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_MUTED);
    doc.text("A LETTER FROM", M, fy);

    // Name
    doc.setFont("times", "italic");
    doc.setFontSize(16);
    doc.setTextColor(...COLOR_GOLD);
    doc.text(f.name, M, fy + 7);

    // Message
    fy = paragraphBlock(doc, `"${f.message}"`, M, fy + 14, COL_W, {
      font: "times", style: "italic", size: 11, color: COLOR_TEXT, lineHeight: FRIEND_LH,
    });

    // Divider between entries
    fy += 4;
    doc.setDrawColor(...COLOR_GOLD);
    doc.setLineWidth(0.1);
    doc.line(PAGE_W / 2 - 8, fy, PAGE_W / 2 + 8, fy);
    fy += 6;
  }



  // ===== Chapter IV — Gallery =====
  newPage(doc, ++pageNum);
  chapterHeader(doc, "chapter four", "A Gallery");
  // 2 cols x 3 rows
  const gW = (PAGE_W - 2 * M - 6) / 2;
  const gH = gW * 1.25;
  let gx = M;
  let gy = M + 46;
  for (let i = 0; i < GALLERY.length; i++) {
    const g = GALLERY[i];
    if (gy + gH + 14 > PAGE_H - 14) {
      newPage(doc, ++pageNum);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...COLOR_MUTED);
      doc.text("A   G A L L E R Y", PAGE_W / 2, M + 6, { align: "center" });
      gy = M + 18;
      gx = M;
    }
    try {
      doc.addImage(imgMap[g.src], "JPEG", gx, gy, gW, gH, undefined, "FAST");
    } catch {
      doc.setDrawColor(...COLOR_GOLD);
      doc.rect(gx, gy, gW, gH);
    }
    doc.setFont("times", "italic");
    doc.setFontSize(9);
    doc.setTextColor(...COLOR_GOLD_SOFT);
    doc.text(g.caption, gx + gW / 2, gy + gH + 5, { align: "center", maxWidth: gW });

    // advance grid
    if (i % 2 === 0) {
      gx = M + gW + 6;
    } else {
      gx = M;
      gy += gH + 12;
    }
  }

  // ===== Chapter V — Memory Highlights =====
  for (let i = 0; i < HIGHLIGHTS.length; i++) {
    const h = HIGHLIGHTS[i];
    newPage(doc, ++pageNum);
    if (i === 0) {
      chapterHeader(doc, "chapter five", "Moments I Keep");
    } else {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...COLOR_MUTED);
      doc.text("M O M E N T S   I   K E E P", PAGE_W / 2, M + 6, { align: "center" });
    }
    const top = i === 0 ? M + 46 : M + 16;
    const imgW = PAGE_W - 2 * M;
    const imgH = imgW * 0.85;
    try {
      doc.addImage(imgMap[h.img], "JPEG", M, top, imgW, imgH, undefined, "FAST");
    } catch {
      doc.setDrawColor(...COLOR_GOLD);
      doc.rect(M, top, imgW, imgH);
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(`MEMORY · 0${i + 1}`, M, top + imgH + 8);
    doc.setFont("times", "italic");
    doc.setFontSize(22);
    doc.setTextColor(...COLOR_GOLD);
    doc.text(h.title, M, top + imgH + 16);
    paragraphBlock(doc, h.caption, M, top + imgH + 22, imgW, {
      font: "times", style: "italic", size: 11, color: COLOR_TEXT, lineHeight: 6,
    });
  }

  // ===== Chapter VI — Songs =====
  newPage(doc, ++pageNum);
  chapterHeader(doc, "chapter six", "The Soundtrack");
  let sy = M + 48;
  const allSongs = [
    ...SEED_SONGS,
    ...userSongs.map((s) => ({ title: s.title, artist: s.artist, note: s.note })),
  ];
  for (let i = 0; i < allSongs.length; i++) {
    if (sy > PAGE_H - 28) {
      newPage(doc, ++pageNum);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...COLOR_MUTED);
      doc.text("T H E   S O U N D T R A C K", PAGE_W / 2, M + 6, { align: "center" });
      sy = M + 18;
    }
    const s = allSongs[i];
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...COLOR_MUTED);
    doc.text(`${(i + 1).toString().padStart(2, "0")}`, M, sy);
    doc.setFont("times", "italic");
    doc.setFontSize(15);
    doc.setTextColor(...COLOR_GOLD);
    doc.text(s.title, M + 10, sy);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...COLOR_TEXT);
    doc.text(s.artist, M + 10, sy + 6);
    if (s.note) {
      doc.setFont("times", "italic");
      doc.setFontSize(9);
      doc.setTextColor(...COLOR_GOLD_SOFT);
      sy = paragraphBlock(doc, `"${s.note}"`, M + 10, sy + 12, PAGE_W - 2 * M - 10, {
        font: "times", style: "italic", size: 9, color: COLOR_GOLD_SOFT, lineHeight: 5,
      });
      sy += 6;
    } else {
      sy += 14;
    }
    doc.setDrawColor(...COLOR_GOLD);
    doc.setLineWidth(0.05);
    doc.line(M, sy, PAGE_W - M, sy);
    sy += 6;
  }

  // ===== Chapter VII — Wishes =====
  newPage(doc, ++pageNum);
  chapterHeader(doc, "chapter seven", "A Jar of Wishes");
  const wishes = [...extraWishes, ...SEED_WISHES];
  let wy = M + 48;
  doc.setFont("times", "italic");
  doc.setFontSize(12);
  doc.setTextColor(...COLOR_TEXT);
  for (const w of wishes) {
    if (wy > PAGE_H - 24) {
      newPage(doc, ++pageNum);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...COLOR_MUTED);
      doc.text("A   J A R   O F   W I S H E S", PAGE_W / 2, M + 6, { align: "center" });
      wy = M + 18;
      doc.setFont("times", "italic");
      doc.setFontSize(12);
      doc.setTextColor(...COLOR_TEXT);
    }
    doc.setTextColor(...COLOR_GOLD);
    doc.text("✦", M, wy);
    doc.setTextColor(...COLOR_TEXT);
    wy = paragraphBlock(doc, w, M + 6, wy, PAGE_W - 2 * M - 6, {
      font: "times", style: "italic", size: 12, color: COLOR_TEXT, lineHeight: 6,
    });
    wy += 6;
  }

  // ===== Chapter VIII — Thank you (closing) =====
  newPage(doc, ++pageNum);
  chapterHeader(doc, "fin", "Thank You, Angela");
  fy = M + 56;
  fy = paragraphBlock(
    doc,
    "for being you, for letting me celebrate you, and for filling these eighteen years with so much light.",
    M, fy, PAGE_W - 2 * M,
    { font: "times", style: "italic", size: 13, color: COLOR_TEXT, align: "center", lineHeight: 7 },
  );
  fy += 14;
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.3);
  doc.line(PAGE_W / 2 - 18, fy, PAGE_W / 2 + 18, fy);
  fy += 10;
  doc.setFont("times", "italic");
  doc.setFontSize(20);
  doc.setTextColor(...COLOR_GOLD);
  doc.text("With all my love", PAGE_W / 2, fy, { align: "center" });
  fy += 14;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("M A Y   ·   0 3   ·   2 0 2 6", PAGE_W / 2, fy, { align: "center" });

  // ===== Back cover =====
  newPage(doc, ++pageNum, false);
  drawCherry(doc, PAGE_W / 2, PAGE_H / 2 - 14, 3);
  doc.setFont("times", "italic");
  doc.setFontSize(10);
  doc.setTextColor(...COLOR_MUTED);
  doc.text("a keepsake, printed with love", PAGE_W / 2, PAGE_H / 2 + 4, { align: "center" });

  doc.save("A-Letter-for-Angela.pdf");
}
