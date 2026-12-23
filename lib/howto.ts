export interface HowToStep {
  name: string;
  text: string;
}

// Matches a step written as an H3 heading, e.g.
//   ### Step 1: Learn the three coverage types
const HEADING_STEP_RE = /^### Step (\d+):\s*(.+?)\s*$/;

// Matches a step written as a bold lead-in paragraph, e.g.
//   **Step 1: Find your annual premium.** Take your monthly ...
const BOLD_STEP_RE = /^\*\*Step (\d+):\s*(.+?)\*\*\s*(.*)$/;

const ANY_HEADING_RE = /^#{1,6}\s/;
const LIST_ITEM_RE = /^\s*(?:[-*+]|\d+[.)])\s/;

/**
 * Strip inline markdown formatting, keeping the plain text.
 * Links become their link text, bold/italic/code markers are dropped.
 * The wording itself is never rewritten — only formatting is removed.
 */
export function stripMarkdownInline(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(^|[^\w*])\*([^*]+)\*/g, "$1$2")
    .replace(/(^|[^\w_])_([^_]+)_/g, "$1$2")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Extract a HowTo step sequence from an article's MDX body.
 *
 * Recognises two shapes that occur in the existing articles:
 *  - `### Step N: <title>` headings, with the step text taken from the
 *    paragraphs under the heading (until the next heading); list items,
 *    tables and JSX components are skipped.
 *  - `**Step N: <title>** <text>` bold lead-in paragraphs, where the step
 *    text is the rest of that paragraph.
 *
 * Only a complete numbered sequence Step 1..N with N >= 3 is returned.
 * Anything else (no steps, fewer than 3, a gap in the numbering) returns
 * an empty array, so no HowTo schema is emitted for that article.
 */
export function extractHowToSteps(content: string): HowToStep[] {
  const lines = content.split("\n");
  const found: { num: number; name: string; text: string }[] = [];
  let current: { num: number; name: string; parts: string[] } | null =
    null;

  const flush = () => {
    if (!current) return;
    const text = current.parts.join(" ").trim();
    if (text) {
      found.push({ num: current.num, name: current.name, text });
    }
    current = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    const headingMatch = line.match(HEADING_STEP_RE);
    if (headingMatch) {
      flush();
      current = {
        num: Number(headingMatch[1]),
        name: stripMarkdownInline(headingMatch[2]),
        parts: [],
      };
      continue;
    }

    const boldMatch = line.match(BOLD_STEP_RE);
    if (boldMatch) {
      flush();
      current = {
        num: Number(boldMatch[1]),
        name: stripMarkdownInline(boldMatch[2]),
        parts: [],
      };
      const rest = stripMarkdownInline(boldMatch[3]);
      if (rest) current.parts.push(rest);
      continue;
    }

    if (current) {
      if (ANY_HEADING_RE.test(line)) {
        flush();
        continue;
      }
      if (line === "") continue;
      if (line.startsWith("<") || line.startsWith("```")) continue;
      if (LIST_ITEM_RE.test(rawLine)) continue;
      if (line.startsWith("|")) continue;
      const text = stripMarkdownInline(line);
      if (text) current.parts.push(text);
    }
  }
  flush();

  if (found.length < 3) return [];
  for (let i = 0; i < found.length; i++) {
    if (found[i].num !== i + 1) return [];
  }
  return found.map(({ name, text }) => ({ name, text }));
}
