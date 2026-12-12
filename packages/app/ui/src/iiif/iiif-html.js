import {fromHtml} from "hast-util-from-html";
import {sanitize} from "hast-util-sanitize";
import {toHtml} from "hast-util-to-html";
import {localize, readAs} from "@nulib/clover/helpers";

// The HTML IIIF allows in `summary` and in `metadata` and `requiredStatement` values
// (Presentation 3.0 §4.5), kept as Clover keeps it (`core/sanitize.ts`). Clover sanitizes
// once a page mounts; Canopy's pages render once, on the server, so Canopy sanitizes here.
const SCHEMA = {
  tagNames: ["a", "b", "br", "i", "img", "p", "small", "span", "sub", "sup"],
  // A link's `title` stays only to name an image in it (`nameOfLink`).
  attributes: {"*": ["href", "src", "alt", "height", "width", "lang", "dir"], a: ["title"]},
  // DOMPurify's: these go with all they hold.
  strip: [
    "annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math",
    "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script",
    "selectedcontent", "style", "svg", "template", "thead", "title", "video", "xmp",
  ],
};

const SAFE_URL = /^(?:https?|mailto):/i;

// Clover's blocks. One IIIF does not allow goes, but its words stay apart from the next.
const BLOCKS = new Set([
  "address", "article", "aside", "blockquote", "dd", "details", "div", "dl", "dt", "fieldset",
  "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr",
  "li", "main", "nav", "ol", "pre", "section", "summary", "table", "tbody", "td", "tfoot", "th",
  "thead", "tr", "ul",
]);

// Clover's reading of a language's direction (`i18n/direction.ts`), which its entries do
// not export.
const RTL_LANGUAGE =
  /^(ar|arc|ckb|dv|fa|he|iw|ks|ps|sd|syr|ug|ur|yi|ota|prs|azb|pnb|bal|glk|mzn|lrc|khw|nqo|rhg|jrb|jpr|sam|arz|ary|apc|acm|ajp|aeb|ars)$/;
const RTL_SCRIPT = /^(adlm|arab|hebr|nkoo|rohg|syrc|thaa)$/;

function directionOf(lang) {
  if (!lang) return undefined;
  const [primary, ...subtags] = lang.toLowerCase().split(/[-_]/);
  const script = subtags.find((subtag) => /^[a-z]{4}$/.test(subtag));
  return (script ? RTL_SCRIPT.test(script) : RTL_LANGUAGE.test(primary)) ? "rtl" : undefined;
}

const SPACE = {type: "text", value: " "};

function spaceBlocks(node) {
  for (const child of node.children || []) {
    if (child.type !== "element") continue;
    spaceBlocks(child);
    if (BLOCKS.has(child.tagName)) child.children = [SPACE, ...child.children, SPACE];
  }
}

const textOf = (node) =>
  node.type === "text" ? node.value : (node.children || []).map(textOf).join("");

const holds = (node, test) =>
  (node.children || []).some(
    (child) => child.type === "element" && (test(child) || holds(child, test)),
  );

// An image that is all its link holds names the link: by the link's title, or the host it
// goes to (the address, for mailto), as Clover names it (WCAG 2.4.4).
function nameOfLink(link) {
  const href = link && link.properties.href;
  if (!href || textOf(link).trim()) return undefined;
  if (holds(link, (node) => node.tagName === "img" && node.properties.alt)) return undefined;
  const title = String(link.properties.title || "").trim();
  if (title) return title;
  try {
    const url = new URL(href);
    return (url.protocol === "mailto:" ? url.pathname : url.host) || undefined;
  } catch {
    return undefined;
  }
}

// What Clover does once it sanitizes: an http(s) or mailto URL alone stays, and an image
// with none goes; an image with no `alt` is named by its link or left out of the reading
// (`alt=""`, WCAG 1.1.1); a paragraph with no words or image goes; a run of white space is
// one space.
function tidy(node, link) {
  const kept = [];
  for (const child of node.children) {
    const last = kept[kept.length - 1];
    if (child.type === "text") {
      if (last && last.type === "text") last.value += child.value;
      else kept.push({...child});
      continue;
    }
    if (child.type !== "element") continue;
    const {properties} = child;
    for (const key of ["href", "src"]) {
      if (properties[key] != null && !SAFE_URL.test(String(properties[key]).trim())) {
        delete properties[key];
      }
    }
    if (child.tagName === "img") {
      if (!properties.src) continue;
      if (properties.alt == null) properties.alt = nameOfLink(link) ?? "";
    } else {
      tidy(child, child.tagName === "a" ? child : link);
      if (child.tagName === "a") delete properties.title;
      const empty = !textOf(child).trim() && !holds(child, (node) => /^(img|br)$/.test(node.tagName));
      if (child.tagName === "p" && empty) continue;
    }
    kept.push(child);
  }
  for (const child of kept) {
    if (child.type === "text") child.value = child.value.replace(/[ \t\n\r\f]{2,}/g, " ");
  }
  node.children = kept;
}

// A IIIF value as sanitized HTML, in the language Clover reads it in, with that language's
// `lang` and `dir`; null where IIIF reads it as plain text (not wrapped in `<` and `>`).
export function iiifHtml(value, language) {
  const {text, lang} = localize(value, language);
  if (!text || readAs(undefined, text) !== "html") return null;
  const tree = fromHtml(text, {fragment: true});
  spaceBlocks(tree);
  const clean = sanitize(tree, SCHEMA);
  tidy(clean);
  const html = toHtml(clean).replace(/^[ \t\n\r\f]+|[ \t\n\r\f]+$/g, "");
  return {html, lang, dir: directionOf(lang)};
}
