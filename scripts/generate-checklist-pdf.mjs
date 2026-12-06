// Canonical generator for the New Driver Insurance Checklist PDF.
//
// Runs automatically before `next build` (npm "prebuild") so the PDF
// exists in public/ at deploy time and at the clean URL
// /new-driver-insurance-checklist.pdf.
//
// IMPORTANT: the PDF is a BINARY file. It must NEVER be added to the
// github push manifest: `github push-files` builds a UTF-8 snapshot and
// cannot carry binary files (it would reject or corrupt them). The
// manifest generator must exclude public/new-driver-insurance-checklist.pdf
// (same as node_modules, .next, .git, favicon.ico). Regenerate locally with:
//   node scripts/generate-checklist-pdf.mjs
//
// Content rules: simple US English, NO em-dash anywhere, NO prices
// (prices change and need a named source + date; this checklist must
// stay valid for a long time). Branding: navy + orange, flat style,
// no stock photos, no fake faces.
import PDFDocument from "pdfkit";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(
  __dirname,
  "..",
  "public",
  "new-driver-insurance-checklist.pdf",
);

const NAVY = "#16324F";
const ORANGE = "#E87722";
const SLATE = "#334155";
const GREY = "#64748B";
const LIGHT_ORANGE_BG = "#FFF4E5";
const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 54;
const BAND_H = 58;
const CONTENT_W = PAGE_W - MARGIN * 2; // 504
const BOTTOM = 54;

const SECTIONS = [
  {
    heading: "1. Before you shop",
    items: [
      [
        "Know your state's minimum coverage.",
        "Every state sets its own minimum. Look it up on your state insurance department website before you shop.",
      ],
      [
        "Decide: liability only or full coverage?",
        "Liability pays for damage you cause to others. Full coverage adds protection for your own car (collision and comprehensive).",
      ],
      [
        "Check for extra required coverage.",
        "Some states require uninsured motorist coverage or personal injury protection. Know what your state requires.",
      ],
      [
        "Gather your documents.",
        "Have your driver's license, the car's VIN, your address, and your driving history ready. Insurers ask for all of these.",
      ],
      [
        "Know your car's details.",
        "Year, make, model, and whether it is financed or leased. Lenders usually require full coverage.",
      ],
    ],
  },
  {
    heading: "2. Compare quotes",
    items: [
      [
        "Get quotes from at least three companies.",
        "The same driver can get very different prices from different insurers. Three quotes is the minimum for a fair comparison.",
      ],
      [
        "Compare the same coverage on every quote.",
        "Use the same limits and the same deductible for each quote, or the prices mean nothing.",
      ],
      [
        "Ask about every discount.",
        "Good student, safe driver, bundling, anti-theft device, paying in full, and low mileage can all lower your price.",
      ],
      [
        "Check each company's complaint record.",
        "Your state insurance department publishes complaint data. A cheap price is not a bargain from a company that fights claims.",
      ],
      [
        "Read the exclusions before you buy.",
        "Know what the policy does not cover. Surprises after an accident are the worst kind.",
      ],
    ],
  },
  {
    heading: "3. After you buy",
    items: [
      [
        "Keep proof of insurance in your car.",
        "Carry the paper card, or keep your insurer's app on your phone. Most states require proof at a traffic stop.",
      ],
      [
        "Save your insurer's claims number.",
        "Put the claims phone number in your phone now, not after an accident.",
      ],
      [
        "Know how to file a claim.",
        "Learn what to do at the scene, which photos to take, and how soon you must report the accident.",
      ],
      [
        "Mark your renewal date.",
        "Set a reminder one month before renewal so you can shop for a better price before the policy renews.",
      ],
      [
        "Tell your insurer about changes.",
        "A new address, a new car, or a new driver in your household can change your coverage and your price.",
      ],
      [
        "Review your coverage once a year.",
        "Or after any big life change. The right coverage at 19 is not always the right coverage at 25.",
      ],
    ],
  },
];

const doc = new PDFDocument({
  size: "LETTER",
  margins: { top: BAND_H + 22, bottom: BOTTOM, left: MARGIN, right: MARGIN },
  info: {
    Title: "New Driver Insurance Checklist",
    Author: "Alex Pratama, Paw & Policy",
    Subject:
      "A free checklist for new drivers buying their first car insurance in the United States.",
    Keywords: "car insurance, new driver, checklist, Paw & Policy",
  },
});
doc.pipe(fs.createWriteStream(OUT));

let pageNo = 0;

function drawPaw(cx, cy) {
  // White flat paw mark: one pad ellipse + four toe ellipses.
  doc.fillColor("#FFFFFF");
  doc.ellipse(cx, cy - 1, 9, 6.5).fill();
  doc.ellipse(cx - 13, cy + 4, 3.4, 4.6).fill();
  doc.ellipse(cx - 4.5, cy + 9, 3.6, 5).fill();
  doc.ellipse(cx + 4.5, cy + 9, 3.6, 5).fill();
  doc.ellipse(cx + 13, cy + 4, 3.4, 4.6).fill();
}

function drawChrome() {
  pageNo += 1;
  const savedX = doc.x;
  const savedY = doc.y;
  // The chrome (header band + footer) sits outside the content margins,
  // and pdfkit would otherwise start a new page when text is drawn past
  // the bottom margin. Neutralise the bottom margin while drawing it.
  const savedBottom = doc.page.margins.bottom;
  doc.page.margins.bottom = 0;
  // pdfkit coordinates start at the TOP of the page (y grows downward).
  // Navy header band + orange rule.
  doc.fillColor(NAVY).rect(0, 0, PAGE_W, BAND_H).fill();
  doc.fillColor(ORANGE).rect(0, BAND_H, PAGE_W, 3).fill();
  drawPaw(68, 30);
  doc
    .font("Helvetica-Bold")
    .fontSize(14)
    .fillColor("#FFFFFF")
    .text("PAW & POLICY", 100, 21, { lineBreak: false });
  doc
    .font("Helvetica")
    .fontSize(9)
    .fillColor("#FFFFFF")
    .text("pawandpolicy.com", MARGIN, 24, {
      width: CONTENT_W,
      align: "right",
    });
  // Footer (36 pt above the bottom edge).
  const footerY = PAGE_H - 36;
  doc.font("Helvetica").fontSize(8).fillColor(GREY);
  doc.text("Paw & Policy  •  pawandpolicy.com", MARGIN, footerY);
  doc.text(`Page ${pageNo}`, MARGIN, footerY, {
    width: CONTENT_W,
    align: "right",
  });
  doc.page.margins.bottom = savedBottom;
  doc.x = savedX;
  doc.y = savedY;
}

function ensureSpace(minHeight) {
  if (doc.y > PAGE_H - BOTTOM - minHeight) {
    doc.addPage();
  }
}

function drawItem(lead, body) {
  // Measure first and move to a fresh page when the whole item does not
  // fit: the checkbox is drawn at an absolute position, so an item that
  // straddles a page break would leave its box on the previous page
  // (and pdfkit's continued text overlaps when it breaks mid-item).
  doc.font("Helvetica").fontSize(10.8);
  const h =
    doc.heightOfString(lead + " " + body, {
      width: CONTENT_W - 30,
      lineGap: 3,
    }) + 16;
  if (doc.y + h > PAGE_H - BOTTOM) {
    doc.addPage();
  }
  const yTop = doc.y;
  doc.save();
  doc.strokeColor(NAVY).lineWidth(1.4);
  doc.rect(MARGIN, yTop + 2, 13, 13).stroke();
  doc.restore();
  doc
    .font("Helvetica-Bold")
    .fontSize(10.8)
    .fillColor(NAVY)
    .text(lead + " ", MARGIN + 30, yTop, {
      width: CONTENT_W - 30,
      lineGap: 3,
      continued: true,
    });
  doc
    .font("Helvetica")
    .fontSize(10.8)
    .fillColor(SLATE)
    .text(body, { lineGap: 3 });
  doc.moveDown(0.35);
}

doc.on("pageAdded", drawChrome);
drawChrome();

// Title block.
doc
  .font("Helvetica-Bold")
  .fontSize(26)
  .fillColor(NAVY)
  .text("New Driver Insurance Checklist", { width: CONTENT_W, lineGap: 2 });
doc.moveDown(0.25);
doc
  .font("Helvetica")
  .fontSize(12.5)
  .fillColor(SLATE)
  .text(
    "Your first car insurance policy in the United States, step by step.",
    { width: CONTENT_W },
  );
doc.moveDown(0.25);
doc
  .font("Helvetica")
  .fontSize(10)
  .fillColor(GREY)
  .text("By Alex Pratama  •  Paw & Policy  •  pawandpolicy.com", {
    width: CONTENT_W,
  });
doc.moveDown(0.6);
doc
  .font("Helvetica")
  .fontSize(11)
  .fillColor(SLATE)
  .text(
    "Buying car insurance for the first time can feel confusing. Work through this checklist before you buy, and again right after. Tick each box as you go. It covers the steps most new drivers miss.",
    { width: CONTENT_W, lineGap: 5 },
  );
doc.moveDown(0.5);

for (const section of SECTIONS) {
  // Keep each heading with its first item (no orphan heading at a page bottom).
  ensureSpace(100);
  doc
    .font("Helvetica-Bold")
    .fontSize(14.5)
    .fillColor(NAVY)
    .text(section.heading, { width: CONTENT_W });
  doc.moveDown(0.4);
  for (const [lead, body] of section.items) {
    drawItem(lead, body);
  }
  doc.moveDown(0.3);
}

// Callout box.
doc.moveDown(0.4);
const calloutTitle = "Free tools at pawandpolicy.com";
const calloutBody =
  "Estimate your cost with the Car Insurance Cost Estimator, then find your cheapest option with Find Your Cheapest Insurance. Both are free, and neither asks for your name.";
doc.font("Helvetica-Bold").fontSize(11);
const titleH = doc.heightOfString(calloutTitle, { width: CONTENT_W - 28 });
doc.font("Helvetica").fontSize(11);
const bodyH = doc.heightOfString(calloutBody, {
  width: CONTENT_W - 28,
  lineGap: 5,
});
const boxH = 10 + titleH + 4 + bodyH + 10;
ensureSpace(boxH + 30);
const boxY = doc.y;
doc
  .save()
  .fillColor(LIGHT_ORANGE_BG)
  .rect(MARGIN, boxY, CONTENT_W, boxH)
  .fill()
  .strokeColor(ORANGE)
  .lineWidth(1)
  .rect(MARGIN, boxY, CONTENT_W, boxH)
  .stroke()
  .restore();
doc
  .font("Helvetica-Bold")
  .fontSize(11)
  .fillColor(NAVY)
  .text(calloutTitle, MARGIN + 14, boxY + 10, { width: CONTENT_W - 28 });
doc
  .font("Helvetica")
  .fontSize(11)
  .fillColor(NAVY)
  .text(calloutBody, MARGIN + 14, boxY + 10 + titleH + 4, {
    width: CONTENT_W - 28,
    lineGap: 5,
  });
doc.y = boxY + boxH;
doc.moveDown(0.8);
doc
  .font("Helvetica")
  .fontSize(9)
  .fillColor(GREY)
  .text(
    "This checklist is general education, not insurance advice. Rules, minimums, and prices differ by state and change over time. Always confirm details with your state insurance department or a licensed agent. Paw & Policy, pawandpolicy.com.",
    { width: CONTENT_W, lineGap: 4 },
  );

doc.on("end", () => {
  console.log("Wrote", OUT, "pages:", pageNo);
});
doc.end();
