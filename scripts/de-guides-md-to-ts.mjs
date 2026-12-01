/**
 * Convert 46 DE SEO guide markdown drafts → src/de-poc/content/*.de.ts
 * and write src/de-poc/registry.ts + scripts/data/en-de-blog-paths.mjs.
 *
 * Excludes Best Car Maintenance Apps (unpublished in FR).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EN_TO_DE_PRODUCT_PATH } from "./data/en-de-product-paths.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXCLUDED_ID = "best-car-maintenance-apps";
const SAFETY_CTA_AFTER_HEADING = new Set([
  "why-does-my-car-smell-like-gas",
]);

const FR_PUBLISHED_IDS = [
  "how-to-track-car-maintenance",
  "what-to-include-in-a-car-service-history",
  "car-maintenance-schedule-by-mileage",
  "when-to-change-engine-oil",
  "when-to-change-coolant",
  "when-to-replace-brake-pads",
  "when-to-check-tire-pressure",
  "why-wont-my-car-start",
  "how-to-keep-car-service-records-organized",
  "how-to-prepare-car-for-road-trip",
  "car-maintenance-checklist",
  "used-car-inspection-checklist",
  "what-car-fluids-should-i-check",
  "what-does-check-engine-light-mean",
  "when-to-change-brake-fluid",
  "when-to-change-fuel-filter",
  "when-to-change-oil-filter",
  "when-to-change-power-steering-fluid",
  "when-to-change-transmission-fluid",
  "when-to-get-wheel-alignment",
  "when-to-replace-brake-rotors",
  "when-to-replace-cabin-air-filter",
  "when-to-replace-car-battery",
  "when-to-replace-engine-air-filter",
  "when-to-replace-headlights",
  "when-to-replace-serpentine-belt",
  "when-to-replace-shocks-and-struts",
  "when-to-replace-spark-plugs",
  "when-to-replace-timing-belt",
  "when-to-replace-tires",
  "when-to-replace-windshield-wipers",
  "when-to-rotate-tires",
  "when-to-service-car-ac",
  "why-are-my-brakes-squeaking",
  "why-are-my-tires-wearing-unevenly",
  "why-does-my-car-battery-keep-dying",
  "why-does-my-car-smell-like-burning",
  "why-does-my-car-smell-like-gas",
  "why-is-my-car-leaking-coolant",
  "why-is-my-car-leaking-oil",
  "why-is-my-car-overheating",
  "why-is-my-car-pulling-to-one-side",
  "why-is-my-car-shaking",
  "why-is-my-fuel-economy-getting-worse",
  "why-is-my-steering-wheel-shaking",
  "why-is-there-white-smoke-from-exhaust",
];

function idToExportName(id) {
  return `${id.replace(/-([a-z])/g, (_, c) => c.toUpperCase()).replace(/-/g, "")}De`;
}

function inferCtaKind(id) {
  if (id.startsWith("why-") || id === "what-does-check-engine-light-mean") return "symptom";
  if (id.startsWith("when-to-replace-")) return "replacement";
  if (id === "used-car-inspection-checklist" || id === "how-to-keep-car-service-records-organized") {
    return "records";
  }
  if (id.includes("checklist")) return "checklist";
  if (id.startsWith("how-to-")) return "records";
  return "interval";
}

function walkMdFiles() {
  const out = [];
  for (const name of fs.readdirSync(root)) {
    if (!name.startsWith(".de-seo-guides-")) continue;
    const dir = path.join(root, name);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith(".de.md")) out.push(path.join(dir, file));
    }
  }
  return out;
}

function loadManifest() {
  const csv = fs.readFileSync(path.join(root, ".de-seo-guides-final-11", "MANIFEST.csv"), "utf8");
  const rows = csv.trim().split("\n").slice(1);
  return rows.map((line) => {
    const [enSlug, enPath, dePath] = line.split(",");
    return {
      id: enSlug.trim(),
      enPath: enPath.trim(),
      path: dePath.trim(),
      slug: dePath.trim().replace("/de/blog/", ""),
    };
  });
}

function pickField(block, label) {
  const re = new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)$`, "im");
  const m = block.match(re);
  return m ? m[1].replace(/^`|`$/g, "").trim() : "";
}

function parseSeo(md) {
  const seoIdx = md.search(/^## SEO\s*$/m);
  if (seoIdx < 0) return {};
  const rest = md.slice(seoIdx);
  const next = rest.search(/\n## (?!SEO)/);
  const block = next >= 0 ? rest.slice(0, next) : rest;
  return {
    title: pickField(block, "Title"),
    description: pickField(block, "Description"),
    path: pickField(block, "Path").replace(/`/g, ""),
    breadcrumb: pickField(block, "Breadcrumb"),
  };
}

function parseCtaTexte(md) {
  const idx = md.search(/^## CTA-Texte\s*$/m);
  if (idx < 0) return {};
  const rest = md.slice(idx);
  const next = rest.search(/\n## /);
  const block = next >= 0 ? rest.slice(0, next) : rest;
  const primary = block.match(/\*\*Primärer Banner\*\*([\s\S]*?)(?:\*\*Footer-Banner\*\*|$)/);
  const footer = block.match(/\*\*Footer-Banner\*\*([\s\S]*?)(?:\*\*Zurück-Link|\n## |$)/);
  const pick = (section, key) => {
    if (!section) return "";
    const m = section.match(new RegExp(`-\\s*${key}:\\s*(.+)`, "i"));
    return m ? m[1].trim() : "";
  };
  const p = primary ? primary[1] : "";
  const f = footer ? footer[1] : "";
  return {
    headline: pick(p, "Überschrift"),
    subtitle: pick(p, "Text"),
    imageAlt: pick(p, "Bild-Alt"),
    endHeadline: pick(f, "Überschrift"),
    endSubtitle: pick(f, "Text"),
  };
}

function stripEditorialSections(md) {
  const cuts = [
    /^## SEO\s*$/m,
    /^## CTA-Texte\s*$/m,
    /^## Verlinkung\s*$/m,
    /^## Interne Links\s*$/m,
    /^## JSON-LD-Hinweis\s*$/m,
  ];
  let cutAt = md.length;
  for (const re of cuts) {
    const m = md.search(re);
    if (m >= 0 && m < cutAt) cutAt = m;
  }
  return md.slice(0, cutAt);
}

function extractArtikel(md) {
  const idx = md.search(/^## Artikel\s*$/m);
  const body = idx >= 0 ? md.slice(idx).replace(/^## Artikel\s*/, "") : md;
  return stripEditorialSections(body);
}

function isEditorialLine(t) {
  if (!t) return false;
  if (t.startsWith(">")) return true;
  if (/^\[Primärer Download-Banner/i.test(t)) return true;
  if (/^\*\*\[Primärer Download-Banner/i.test(t)) return true;
  if (/Redaktioneller Hinweis/i.test(t)) return true;
  if (/^EN-Quelle:/i.test(t)) return true;
  if (/^\*Quellenhinweis/i.test(t)) return true;
  if (/Beim Veröffentlichen/i.test(t)) return true;
  if (t === "---") return true;
  return false;
}

function preserveRichInline(s) {
  return s.replace(/\s+/g, " ").trim();
}

function monthToDate(label) {
  const map = {
    januar: "01",
    februar: "02",
    märz: "03",
    marz: "03",
    april: "04",
    mai: "05",
    juni: "06",
    juli: "07",
    august: "08",
    september: "09",
    oktober: "10",
    november: "11",
    dezember: "12",
  };
  const m = label.match(/(Januar|Februar|März|Marz|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)\s+(\d{4})/i);
  if (!m) return "2026-12-01";
  const month = map[m[1].toLowerCase().replace("ä", "a")];
  return `${m[2]}-${month}-01`;
}

function normalizeHref(href, aliases) {
  if (href.startsWith("https://www.carcarediary.com")) {
    href = href.replace("https://www.carcarediary.com", "");
  }
  href = href.replace(/\/$/, "") || "/";
  if (href === "/de/blog/beste-autowartung-apps" || href.includes("best-car-maintenance-apps")) {
    return "/blog/best-car-maintenance-apps";
  }
  return aliases[href] ?? href;
}

function rewriteInlineHrefs(text, aliases) {
  return text.replace(/\]\(([^)]+)\)/g, (_, href) => `](${normalizeHref(href, aliases)})`);
}

function parseTable(lines, startIdx) {
  const rows = [];
  let i = startIdx;
  while (i < lines.length && lines[i].trim().startsWith("|")) {
    const cells = lines[i]
      .split("|")
      .slice(1, -1)
      .map((c) => preserveRichInline(c.trim()));
    if (!cells.every((c) => /^[-:]+$/.test(c))) rows.push(cells);
    i++;
  }
  return { rows, next: i };
}

function parseFaqs(sectionLines) {
  const faqs = [];
  let i = 0;
  while (i < sectionLines.length) {
    const t = sectionLines[i].trim();
    if (t.startsWith("### ")) {
      const q = t.replace(/^###\s+/, "").trim();
      i++;
      const ansLines = [];
      while (i < sectionLines.length) {
        const ln = sectionLines[i].trim();
        if (ln.startsWith("### ") || ln.startsWith("## ")) break;
        if (isEditorialLine(ln)) {
          i++;
          continue;
        }
        if (!ln) {
          i++;
          continue;
        }
        ansLines.push(preserveRichInline(sectionLines[i]));
        i++;
      }
      if (q && ansLines.length) faqs.push({ question: q, answer: ansLines.join(" ") });
      continue;
    }
    i++;
  }
  return faqs;
}

function parseThematicLink(t, aliases) {
  const m = t.match(/\*\*Thematischer Link:\*\*\s*`?(\/[^`\s]+)`?(?:\s*\(([^)]+)\))?/i);
  if (!m) return null;
  const href = normalizeHref(m[1], aliases);
  const label = m[2] && !/DE erst/i.test(m[2]) ? m[2] : href.replace(/^\/(de\/)?blog\//, "").replace(/-/g, " ");
  return { type: "links", intro: "Weiterlesen:", links: [{ label, href }] };
}

function parseArticle(md, config, aliases) {
  const seo = parseSeo(md);
  const ctaCopy = parseCtaTexte(md);
  const body = extractArtikel(md);
  const titleMatch = body.match(/^# (.+)$/m);
  const heroTitle = titleMatch ? titleMatch[1].trim() : config.breadcrumbTitle;
  const ledeLines = [];
  let lastUpdatedLabel;
  const afterH1 = body.slice(body.indexOf("# "));
  for (const line of afterH1.split("\n").slice(1)) {
    if (line.startsWith("## ")) break;
    const t = line.trim();
    if (!t || isEditorialLine(t)) continue;
    if (/^\*\*Zuletzt aktualisiert/i.test(t)) {
      lastUpdatedLabel = t.replace(/^\*\*|\*\*$/g, "").replace(/\s*\(EN-Quelle\)/gi, "").trim();
      continue;
    }
    ledeLines.push(preserveRichInline(t));
  }

  const metaLine = md.match(/^>\s*\*\*EN source:\*\*.+$/m) || md.match(/^>\s*EN-Quelle:.+$/m);
  const meta = metaLine ? metaLine[0] : "";
  let category = "Wartung";
  if (/Kategorie:\s*Fehlersuche/i.test(meta) || /Diagnostic|Troubleshooting|Fehlersuche/i.test(md.slice(0, 400))) {
    category = "Fehlersuche";
  } else if (/Kategorie:\s*Ratgeber/i.test(meta)) {
    category = "Ratgeber";
  }
  const readMatch = meta.match(/(\d+)\s*Min/i) || md.match(/Lesezeit:\s*(?:ca\.\s*)?(\d+)/i);
  const readTime = readMatch ? `${readMatch[1]} Min. Lesezeit` : "5 Min. Lesezeit";
  const dateModified = monthToDate(lastUpdatedLabel || meta);

  let prefaceCallout;
  let shortAnswer;
  const blocks = [];
  let faqs = [];
  let faqHeading = "Häufige Fragen";

  const sections = body.split(/\n(?=## )/);
  for (const section of sections) {
    const lines = section.split("\n");
    const head = lines[0]?.trim() ?? "";
    if (head.startsWith("# ")) continue;
    if (!head.startsWith("## ")) continue;
    const h2 = head.replace(/^##\s+/, "").trim();
    if (/^(SEO|CTA-Texte|Verlinkung|Interne Links|JSON-LD)/i.test(h2)) continue;

    if (/^Kurzantwort/i.test(h2)) {
      const paras = [];
      for (let i = 1; i < lines.length; i++) {
        const t = lines[i].trim();
        if (isEditorialLine(t)) continue;
        if (/^\*\*Wichtig\s*:?\*\*/i.test(t)) {
          prefaceCallout = {
            title: "Wichtig",
            body: preserveRichInline(t.replace(/^\*\*Wichtig\s*:?\*\*\s*/i, "")),
            tone: "warning",
          };
          continue;
        }
        if (t) paras.push(preserveRichInline(rewriteInlineHrefs(t, aliases)));
      }
      shortAnswer = { label: "Kurzantwort", body: paras.join(" ") };
      continue;
    }

    if (/^Häufige Fragen/i.test(h2) || /^FAQ/i.test(h2)) {
      faqHeading = h2;
      faqs = parseFaqs(lines.slice(1));
      continue;
    }

    blocks.push({ type: "heading", text: h2 });
    let i = 1;
    while (i < lines.length) {
      const raw = lines[i];
      const t = raw.trim();
      if (t.startsWith("## ")) break;
      if (isEditorialLine(t)) {
        i++;
        continue;
      }
      if (/^\*\*Wichtig\s*:?\*\*/i.test(t)) {
        blocks.push({
          type: "callout",
          tone: /sofort|nicht weiterfahren|Brand|Gefahr|anhalt/i.test(t) ? "danger" : "warning",
          title: "Wichtig",
          body: preserveRichInline(t.replace(/^\*\*Wichtig\s*:?\*\*\s*/i, "")),
        });
        i++;
        continue;
      }
      const thematic = parseThematicLink(t, aliases);
      if (thematic) {
        blocks.push(thematic);
        i++;
        continue;
      }
      if (t.startsWith("#### ")) {
        blocks.push({ type: "subheading", text: t.replace(/^####\s+/, ""), level: 4 });
        i++;
        continue;
      }
      if (t.startsWith("### ")) {
        blocks.push({ type: "subheading", text: t.replace(/^###\s+/, ""), level: 3 });
        i++;
        continue;
      }
      if (t.startsWith("|")) {
        const { rows, next } = parseTable(lines, i);
        if (rows.length >= 2) {
          blocks.push({ type: "table", headers: rows[0], rows: rows.slice(1) });
        }
        i = next;
        continue;
      }
      if (/^[-*]\s+/.test(t) || /^- \[[ x]\]\s+/i.test(t)) {
        const items = [];
        let check = false;
        while (i < lines.length) {
          const ln = lines[i].trim();
          if (!/^[-*]\s+/.test(ln) && !/^- \[[ x]\]\s+/i.test(ln)) break;
          if (isEditorialLine(ln)) {
            i++;
            continue;
          }
          if (/^- \[[ x]\]\s+/i.test(ln)) {
            check = true;
            items.push(preserveRichInline(rewriteInlineHrefs(ln.replace(/^- \[[ x]\]\s+/i, ""), aliases)));
          } else {
            items.push(preserveRichInline(rewriteInlineHrefs(ln.replace(/^[-*]\s+/, ""), aliases)));
          }
          i++;
        }
        if (items.length) {
          blocks.push(check ? { type: "list", variant: "check", items } : { type: "list", variant: "bullet", items });
        }
        continue;
      }
      if (/^\d+\.\s+/.test(t)) {
        const items = [];
        while (i < lines.length) {
          const ln = lines[i].trim();
          if (!/^\d+\.\s+/.test(ln)) break;
          items.push(preserveRichInline(rewriteInlineHrefs(ln.replace(/^\d+\.\s+/, ""), aliases)));
          i++;
        }
        if (items.length) blocks.push({ type: "list", variant: "steps", items });
        continue;
      }
      if (/\]\(\//.test(t) && /\*\*.+\*\*/.test(t)) {
        const links = [];
        const re = /\[([^\]]+)\]\(([^)]+)\)/g;
        let m;
        while ((m = re.exec(t))) {
          links.push({ label: m[1], href: normalizeHref(m[2], aliases) });
        }
        if (links.length >= 2) {
          const intro = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "").replace(/[·•|]+/g, " ").trim();
          blocks.push({ type: "links", intro: intro || "Weiterlesen:", links });
          i++;
          continue;
        }
      }
      if (t) blocks.push({ type: "paragraph", text: preserveRichInline(rewriteInlineHrefs(t, aliases)) });
      i++;
    }
  }

  collapseChecklistCards(blocks);
  insertSafetyPrimaryCta(blocks, config.id);

  const breadcrumbTitle =
    seo.breadcrumb?.split(">").pop()?.trim() ||
    (seo.title && seo.title.length <= 48 ? seo.title.replace(/\s*\|\s*CarCare Diary$/, "") : heroTitle);

  return {
    seo: {
      title: seo.title || heroTitle,
      description: seo.description || ledeLines.join(" ").slice(0, 155),
      path: seo.path || config.path,
      dateModified,
    },
    hero: {
      title: heroTitle,
      category,
      readTime,
      lede: ledeLines.join(" "),
    },
    lastUpdatedLabel,
    prefaceCallout,
    shortAnswer,
    blocks,
    faqs,
    faqHeading,
    breadcrumbTitle,
    ctaSlug: config.slug,
    cta: {
      kind: inferCtaKind(config.id),
      headline: ctaCopy.headline || "CarCare Diary kostenlos herunterladen",
      endHeadline: ctaCopy.endHeadline || ctaCopy.headline || "Wartungshistorie auf dem Smartphone",
      subtitle: ctaCopy.subtitle,
      endSubtitle: ctaCopy.endSubtitle,
      image: "log",
      imageAlt: ctaCopy.imageAlt || "CarCare Diary: Wartungseintrag hinzufügen",
    },
    exportName: config.exportName,
    id: config.id,
    enPath: config.enPath,
  };
}

function collapseChecklistCards(blocks) {
  let i = 0;
  while (i < blocks.length) {
    if (blocks[i].type !== "subheading" || blocks[i].level === 4) {
      i++;
      continue;
    }
    const cards = [];
    let j = i;
    while (j < blocks.length && blocks[j].type === "subheading" && blocks[j].level !== 4) {
      const title = blocks[j].text;
      j++;
      let badge;
      if (j < blocks.length && blocks[j].type === "paragraph" && /^\*\*Richtwert:\*\*/.test(blocks[j].text)) {
        badge = blocks[j].text.replace(/^\*\*Richtwert:\*\*\s*/, "");
        j++;
      }
      if (j < blocks.length && blocks[j].type === "list") {
        cards.push({
          title,
          badge,
          items: blocks[j].items,
          variant: blocks[j].variant === "check" ? "check" : "check",
        });
        j++;
        continue;
      }
      break;
    }
    if (cards.length >= 3) {
      const grid = { type: "cardGrid", cols: 2, cards };
      blocks.splice(i, j - i, grid);
      i++;
      continue;
    }
    i++;
  }
}

function insertSafetyPrimaryCta(blocks, id) {
  if (!SAFETY_CTA_AFTER_HEADING.has(id)) return;
  const idx = blocks.findIndex(
    (b) => b.type === "heading" && /sofort anhalten/i.test(b.text),
  );
  if (idx < 0) return;
  let insertAt = idx + 1;
  while (
    insertAt < blocks.length &&
    blocks[insertAt].type !== "heading" &&
    blocks[insertAt].type !== "primaryCta"
  ) {
    insertAt++;
  }
  if (!blocks.some((b) => b.type === "primaryCta")) {
    blocks.splice(insertAt, 0, { type: "primaryCta" });
  }
}

function tsString(s) {
  return JSON.stringify(s ?? "");
}

function emitListItems(items, pad) {
  return items
    .map((it) => {
      if (typeof it === "string") return `${pad}    ${tsString(it)},`;
      return `${pad}    ${tsString(it.text)},`;
    })
    .join("\n");
}

function emitBlock(b, indent) {
  const pad = "  ".repeat(indent);
  switch (b.type) {
    case "heading":
      return `${pad}{ type: "heading", text: ${tsString(b.text)} },`;
    case "subheading":
      return b.level === 4
        ? `${pad}{ type: "subheading", text: ${tsString(b.text)}, level: 4 },`
        : `${pad}{ type: "subheading", text: ${tsString(b.text)} },`;
    case "paragraph":
      return `${pad}{ type: "paragraph", text: ${tsString(b.text)} },`;
    case "list": {
      const variant = b.variant ? `\n${pad}  variant: ${tsString(b.variant)},` : "";
      return `${pad}{\n${pad}  type: "list",${variant}\n${pad}  items: [\n${emitListItems(b.items, pad)}\n${pad}  ],\n${pad}},`;
    }
    case "links":
      return `${pad}{\n${pad}  type: "links",\n${pad}  intro: ${tsString(b.intro)},\n${pad}  links: [\n${b.links.map((l) => `${pad}    { label: ${tsString(l.label)}, href: ${tsString(l.href)} },`).join("\n")}\n${pad}  ],\n${pad}},`;
    case "table":
      return `${pad}{\n${pad}  type: "table",\n${pad}  headers: [${b.headers.map((c) => tsString(c)).join(", ")}],\n${pad}  rows: [\n${b.rows.map((row) => `${pad}    [${row.map((c) => tsString(c)).join(", ")}],`).join("\n")}\n${pad}  ],\n${pad}},`;
    case "callout": {
      const tone = b.tone ? `, tone: ${tsString(b.tone)}` : "";
      return `${pad}{ type: "callout"${tone}, title: ${tsString(b.title)}, body: ${tsString(b.body)} },`;
    }
    case "primaryCta":
      return `${pad}{ type: "primaryCta" },`;
    case "cardGrid": {
      const cards = b.cards
        .map((c) => {
          const badge = c.badge ? `\n${pad}      badge: ${tsString(c.badge)},` : "";
          return `${pad}    {\n${pad}      title: ${tsString(c.title)},${badge}\n${pad}      items: [\n${c.items.map((it) => `${pad}        ${tsString(it)},`).join("\n")}\n${pad}      ],\n${pad}    }`;
        })
        .join(",\n");
      return `${pad}{\n${pad}  type: "cardGrid",\n${pad}  cols: ${b.cols ?? 2},\n${pad}  cards: [\n${cards},\n${pad}  ],\n${pad}},`;
    }
    default:
      return "";
  }
}

function emitTs(parsed) {
  const PATH = parsed.seo.path;
  const faqLines = parsed.faqs
    .map(
      (f) => `  {
    question: ${tsString(f.question)},
    answer: ${tsString(f.answer)},
  }`,
    )
    .join(",\n");
  const blockLines = parsed.blocks.map((b) => emitBlock(b, 2)).filter(Boolean).join("\n");
  const preface = parsed.prefaceCallout
    ? `  prefaceCallout: {
    title: ${tsString(parsed.prefaceCallout.title)},
    body: ${tsString(parsed.prefaceCallout.body)},
  },
`
    : "";
  const shortAnswer = parsed.shortAnswer
    ? `  shortAnswer: {
    label: ${tsString(parsed.shortAnswer.label)},
    body: ${tsString(parsed.shortAnswer.body)},
  },
`
    : "";
  const lastUpdated = parsed.lastUpdatedLabel
    ? `  lastUpdatedLabel: ${tsString(parsed.lastUpdatedLabel)},
`
    : "";
  const ctaExtra = [];
  if (parsed.cta.subtitle) ctaExtra.push(`    subtitle: ${tsString(parsed.cta.subtitle)},`);
  if (parsed.cta.endSubtitle) ctaExtra.push(`    endSubtitle: ${tsString(parsed.cta.endSubtitle)},`);
  ctaExtra.push(`    imageAlt: ${tsString(parsed.cta.imageAlt)},`);
  const sparkComment =
    parsed.id === "when-to-replace-spark-plugs"
      ? `/** Spark-plug intervals are attributed to the EN source (miles plus converted km). EN lede vs body units differ; DE does not invent corrected technical values. */\n`
      : "";

  return `${sparkComment}import type { LocalizedGuideContent } from "../../content/guides/types";
import { buildGuideJsonLd } from "../../content/guides/types";
import { SITE_URL } from "../../lib/pageSeoHead";

const PATH = ${tsString(PATH)};

const faqs = [
${faqLines},
] as const;

const base: Omit<LocalizedGuideContent, "seo"> & {
  seo: Omit<LocalizedGuideContent["seo"], "jsonLd">;
} = {
  breadcrumbTitle: ${tsString(parsed.breadcrumbTitle)},
  hero: {
    category: ${tsString(parsed.hero.category)},
    readTime: ${tsString(parsed.hero.readTime)},
    title: ${tsString(parsed.hero.title)},
    lede: ${tsString(parsed.hero.lede)},
  },
${lastUpdated}${preface}${shortAnswer}  blocks: [
${blockLines}
  ],
  faqHeading: ${tsString(parsed.faqHeading)},
  faqs: [...faqs],
  ctaSlug: ${tsString(parsed.ctaSlug)},
  cta: {
    kind: ${tsString(parsed.cta.kind)},
    headline: ${tsString(parsed.cta.headline)},
    endHeadline: ${tsString(parsed.cta.endHeadline)},
    image: "log",
${ctaExtra.join("\n")}
  },
  seo: {
    title: ${tsString(parsed.seo.title)},
    description: ${tsString(parsed.seo.description)},
    path: PATH,
    ogType: "article",
    lang: "de",
    ogLocale: "de_DE",
    alternates: [
      { hreflang: "en", path: ${tsString(parsed.enPath)} },
      { hreflang: "de", path: PATH },
      { hreflang: "x-default", path: ${tsString(parsed.enPath)} },
    ],
    datePublished: "2026-12-01",
    dateModified: ${tsString(parsed.seo.dateModified)},
  },
};

export const ${parsed.exportName}: LocalizedGuideContent = {
  ...base,
  seo: {
    ...base.seo,
    jsonLd: buildGuideJsonLd({ ...base, seo: base.seo }, \`\${SITE_URL}\${PATH}\`),
  },
};
`;
}

function emitRegistry(articles) {
  const imports = articles
    .map((a) => `import { ${a.exportName} } from "./content/${a.id}.de";`)
    .join("\n");
  const entries = articles
    .map(
      (a) => `  {
    id: "${a.id}",
    locale: "de" as const,
    slug: "${a.slug}",
    path: "${a.path}",
    published: true,
    content: ${a.exportName},
  },`,
    )
    .join("\n");
  return `import type { LocalizedGuideRegistryEntry } from "../content/guides/types";
${imports}

/** DE localized guides — bundled via extraRoutes (preview + production). */
export const DE_POC_REGISTRY: readonly LocalizedGuideRegistryEntry[] = [
${entries}
];

for (const entry of DE_POC_REGISTRY) {
  const expectedPath = \`/de/blog/\${entry.slug}\`;
  if (entry.path !== expectedPath) {
    throw new Error(\`Registry entry "\${entry.id}" path must be \${expectedPath}\`);
  }
  if (entry.content.seo.path !== entry.path) {
    throw new Error(\`Registry entry "\${entry.id}" content.seo.path must match path\`);
  }
  if (!entry.content.seo.title?.trim() || !entry.content.seo.description?.trim()) {
    throw new Error(\`Registry entry "\${entry.id}" requires seo.title and seo.description\`);
  }
}

export function getDePreviewRegistryEntries(): readonly LocalizedGuideRegistryEntry[] {
  return DE_POC_REGISTRY;
}

export function getPublishedRegistryEntries(): readonly LocalizedGuideRegistryEntry[] {
  return DE_POC_REGISTRY.filter((entry) => entry.published === true);
}

export function getRegistryEntryByPath(path: string): LocalizedGuideRegistryEntry | undefined {
  return DE_POC_REGISTRY.find((entry) => entry.path === path);
}
`;
}

const manifest = loadManifest().filter((row) => row.id !== EXCLUDED_ID);
const mdFiles = walkMdFiles();
const mdById = new Map(
  mdFiles.map((file) => [path.basename(file, ".de.md"), file]),
);

const missing = FR_PUBLISHED_IDS.filter((id) => !manifest.some((m) => m.id === id));
const extra = manifest.filter((m) => !FR_PUBLISHED_IDS.includes(m.id));
if (missing.length || extra.length || manifest.length !== 46) {
  console.error("DE guide ID mismatch vs published FR registry", {
    count: manifest.length,
    missing,
    extra: extra.map((e) => e.id),
  });
  process.exit(1);
}

const aliases = { ...EN_TO_DE_PRODUCT_PATH };
for (const row of manifest) {
  aliases[row.enPath] = row.path;
  aliases[row.path] = row.path;
}

const outDir = path.join(root, "src/de-poc/content");
fs.mkdirSync(outDir, { recursive: true });

const parsedArticles = [];
const warnings = [];

for (const id of FR_PUBLISHED_IDS) {
  const row = manifest.find((m) => m.id === id);
  const mdPath = mdById.get(id);
  if (!mdPath) {
    console.error(`Missing markdown for ${id}`);
    process.exit(1);
  }
  const md = fs.readFileSync(mdPath, "utf8");
  const config = { ...row, exportName: idToExportName(id) };
  const parsed = parseArticle(md, config, aliases);
  if (parsed.faqs.length === 0) warnings.push(`${id}: 0 FAQs`);
  if (!parsed.hero.lede) warnings.push(`${id}: empty lede`);
  if (!parsed.shortAnswer && id.startsWith("why-")) warnings.push(`${id}: missing Kurzantwort`);
  if (id === "why-does-my-car-smell-like-gas" && !parsed.blocks.some((b) => b.type === "primaryCta")) {
    warnings.push(`${id}: missing primaryCta after safety heading`);
  }
  fs.writeFileSync(path.join(outDir, `${id}.de.ts`), emitTs(parsed), "utf8");
  parsedArticles.push({ ...row, exportName: config.exportName, faqCount: parsed.faqs.length });
}

fs.writeFileSync(path.join(root, "src/de-poc/registry.ts"), emitRegistry(parsedArticles), "utf8");

const blogMapLines = parsedArticles
  .map((a) => `  ${JSON.stringify(a.enPath)}: ${JSON.stringify(a.path)},`)
  .join("\n");
fs.writeFileSync(
  path.join(root, "scripts/data/en-de-blog-paths.mjs"),
  `/** EN → DE guide paths (46 published DE guides; Best Apps excluded). */
export const EN_TO_DE_BLOG_PATH = {
${blogMapLines}
};

export const DE_TO_EN_BLOG_PATH = Object.fromEntries(
  Object.entries(EN_TO_DE_BLOG_PATH).map(([en, de]) => [de, en]),
);
`,
  "utf8",
);

console.log(`de-guides-md-to-ts: wrote ${parsedArticles.length} modules`);
for (const a of parsedArticles) {
  console.log(`  ${a.id} → ${a.path} (${a.faqCount} FAQs)`);
}
if (warnings.length) {
  console.log("warnings:");
  for (const w of warnings) console.log(`  ${w}`);
}
