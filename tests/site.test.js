import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(join(root, file), "utf8");

const pages = [
  { file: "index.html", href: "./", label: "Welcome" },
  { file: "research.html", href: "research.html", label: "Research" },
  { file: "publications.html", href: "publications.html", label: "Publications" },
  { file: "about.html", href: "about.html", label: "About Me" },
];

const navOf = (html) => {
  const match = html.match(/<nav aria-label="Main">([\s\S]*?)<\/nav>/);
  assert.ok(match, "page has a main nav");
  return match[1];
};

for (const page of pages) {
  test(`${page.file}: nav lists the four tabs in order`, () => {
    const nav = navOf(read(page.file));
    const labels = [...nav.matchAll(/<a [^>]*>([^<]+)<\/a>/g)].map((m) => m[1]);
    assert.deepEqual(labels, pages.map((p) => p.label));
  });

  test(`${page.file}: marks only its own tab as current`, () => {
    const nav = navOf(read(page.file));
    const current = [...nav.matchAll(/<a ([^>]*aria-current="page"[^>]*)>([^<]+)<\/a>/g)];
    assert.equal(current.length, 1);
    assert.equal(current[0][2], page.label);
    assert.match(current[0][1], new RegExp(`href="${page.href.replace(".", "\\.")}"`));
    assert.match(current[0][1], /class="nav-link active"/);
  });

  test(`${page.file}: has one h1, a main landmark and the bacterium`, () => {
    const html = read(page.file);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
    assert.match(html, /<main id="content">/);
    assert.match(html, /<a class="skip-link" href="#content">/);
    assert.match(html, /<canvas id="bacterium" aria-hidden="true">/);
    assert.match(html, /id="motion-toggle"/);
    assert.match(html, /<script type="module" src="assets\/js\/bacterium\.js">/);
  });

  test(`${page.file}: uses the centered page container`, () => {
    const html = read(page.file);
    assert.match(html, /<div class="page container">/);
    assert.doesNotMatch(html, /container-fluid|offset-md-1/);
  });

  test(`${page.file}: every local link and asset exists`, () => {
    const html = read(page.file);
    const refs = [...html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((r) => !/^(https?:|mailto:|data:|#)/.test(r));
    for (const ref of refs) {
      const path = ref === "./" ? "index.html" : ref.split("#")[0];
      assert.ok(existsSync(join(root, path)), `${ref} exists`);
    }
  });

  test(`${page.file}: never publishes the phone number`, () => {
    assert.doesNotMatch(read(page.file), /871[-.\s]?1182/);
  });
}

const statement =
  "I am interested in how bacterial pathogens control their virulence genes, specifically in identifying novel regulators of virulence factor expression, and using that knowledge to create antibiotic-sparing therapeutics to treat drug-resistant infectious diseases.";

test("research.html opens with the research statement verbatim", () => {
  const html = read("research.html");
  const lede = html.match(/<h1 class="page-title">Research<\/h1>\s*<p class="lede">\s*([\s\S]*?)\s*<\/p>/);
  assert.ok(lede);
  assert.equal(lede[1], statement);
});

test("index.html uses the research statement verbatim as its intro", () => {
  const lede = read("index.html").match(/<p class="lede">\s*([\s\S]*?)\s*<\/p>/);
  assert.ok(lede);
  assert.equal(lede[1], statement);
});

test("publications.html lists all 19 papers, numbered 19 down to 1", () => {
  const html = read("publications.html");
  const lists = [...html.matchAll(/<ol class="pubs" reversed start="(\d+)">([\s\S]*?)<\/ol>/g)];
  let expected = 19;
  let total = 0;
  for (const [, start, body] of lists) {
    assert.equal(Number(start), expected, "numbering continues across years");
    const items = (body.match(/<li>/g) || []).length;
    expected -= items;
    total += items;
  }
  assert.equal(total, 19);
  assert.equal(expected, 0);
});

test("publications.html: every paper but the accepted one links a DOI", () => {
  const html = read("publications.html");
  const items = [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  const withDoi = items.filter((i) => /href="https:\/\/doi\.org\/10\.\d+\/[^"]+"/.test(i));
  const accepted = items.filter((i) => /Accepted\./.test(i));
  assert.equal(accepted.length, 1);
  assert.equal(withDoi.length, items.length - accepted.length);
  assert.ok(html.includes("10.1073/pnas.2210912119"), "uses the corrected PNAS DOI");
});

test("about.html shows the headshot with alt text and fixed dimensions", () => {
  const html = read("about.html");
  const img = html.match(/<img class="headshot"[^>]*>/);
  assert.ok(img);
  assert.match(img[0], /src="assets\/img\/headshot-640\.jpg"/);
  assert.match(img[0], /width="640" height="640"/);
  assert.match(img[0], /alt="[^"]{10,}"/);
  assert.match(html, /<source srcset="assets\/img\/headshot-640\.webp" type="image\/webp">/);
});

test("inner-page sections use the two-column split layout", () => {
  assert.equal((read("research.html").match(/<section class="[^"]*\bsplit\b/g) || []).length, 4);
  assert.equal((read("publications.html").match(/<section class="split pub-year/g) || []).length, 10);
  assert.equal((read("about.html").match(/<section class="[^"]*\bsplit\b/g) || []).length, 3);
  assert.match(read("about.html"), /<div class="profile split">\s*<picture>/);
});

test("index.html shows recent highlights instead of a tab directory", () => {
  const html = read("index.html");
  assert.match(html, /<h2[^>]*>Recent highlights<\/h2>/);
  assert.doesNotMatch(html, /class="directory/);
  const items = html.match(/<ul class="highlights[\s\S]*?<\/ul>/)[0].match(/<li class="col">/g);
  assert.equal(items.length, 3);
});
