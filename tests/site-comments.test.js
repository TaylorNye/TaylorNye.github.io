// The site-comments widget (press C to comment, ~/repos/site-comments) must load locally, on share links and on
// Netlify deploy previews, always with the preview bar, and never on the live GitHub Pages site.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "about.html", "research.html", "publications.html"];

function loaderOf(html) {
  const m = html.match(/<!-- site-comments:[^>]*-->\s*<script>([\s\S]*?)<\/script>/);
  assert.ok(m, "page has the site-comments loader");
  return m[1];
}

/** Runs the loader against a fake hostname and returns the script it injected, if any. */
function run(loader, hostname, protocol = "https:") {
  const injected = [];
  const attrs = {};
  const document = {
    createElement: () => ({ setAttribute: (k, v) => { attrs[k] = v; } }),
    head: { appendChild: (s) => injected.push({ src: s.src, attrs: { ...attrs } }) },
  };
  new Function("location", "document", loader)({ hostname, origin: `${protocol}//${hostname}` }, document);
  return injected[0];
}

for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8");
  const loader = loaderOf(html);

  test(`${page}: includes the snippet once, filed under "taylornye"`, () => {
    assert.equal(html.match(/site-comments:/g).length, 1);
    assert.equal(run(loader, "localhost", "http:").attrs["data-site"], "taylornye");
  });

  test(`${page}: Netlify deploy previews load the widget from comments.kev.tools with the preview bar`, () => {
    const s = run(loader, "deploy-preview-1--taylornye.netlify.app");
    assert.equal(s.src, "https://comments.kev.tools/comments.js");
    assert.equal(s.attrs["data-preview-bar"], "true");
  });

  test(`${page}: locally and on share links, also with the preview bar`, () => {
    const local = run(loader, "localhost", "http:");
    assert.equal(local.src, "http://localhost:4545/comments.js");
    assert.equal(local.attrs["data-preview-bar"], "true");
    const share = run(loader, "happy-words-here.trycloudflare.com");
    assert.equal(share.src, "https://happy-words-here.trycloudflare.com/__site-comments/comments.js");
    assert.equal(share.attrs["data-preview-bar"], "true");
  });

  test(`${page}: never loads on GitHub Pages`, () => {
    for (const host of ["taylornye.github.io", "TaylorNye.github.io", "8.8.8.8", "trycloudflare.com", "local"]) {
      assert.equal(run(loader, host), undefined, `does not load on ${host}`);
    }
  });
}
