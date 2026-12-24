import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE_ORIGIN = 'https://www.hanzigo.io.vn';

function listServerlessApiFiles(dir, rootDir = dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listServerlessApiFiles(fullPath, rootDir));
    } else if (entry.name.endsWith('.js') || entry.name.endsWith('.ts')) {
      results.push(path.relative(rootDir, fullPath));
    }
  }
  return results;
}

test('1. index.html contains valid JSON-LD @graph with WebSite, EducationalOrganization, and Course', () => {
  const html = fs.readFileSync(path.resolve('index.html'), 'utf8');
  const match = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert.ok(match, 'Missing <script type="application/ld+json"> in index.html');

  const jsonLd = JSON.parse(match[1].trim());
  assert.equal(jsonLd['@context'], 'https://schema.org');
  assert.ok(Array.isArray(jsonLd['@graph']), 'JSON-LD must use @graph array');

  const byType = new Map(jsonLd['@graph'].map((item) => [item['@type'], item]));
  assert.ok(byType.has('WebSite'), 'Missing WebSite entity');
  assert.ok(byType.has('EducationalOrganization'), 'Missing EducationalOrganization entity');
  assert.ok(byType.has('Course'), 'Missing Course entity');

  assert.equal(byType.get('WebSite').url, `${SITE_ORIGIN}/`);
  assert.equal(byType.get('EducationalOrganization').url, `${SITE_ORIGIN}/`);
  assert.equal(byType.get('EducationalOrganization').logo, `${SITE_ORIGIN}/og-image.png`);
  assert.ok(JSON.stringify(byType.get('Course')).includes('HSK 1–9'));
});

test('2. public/sitemap.xml covers homepage and 100% of static HTML files with zero SPA shell routes', () => {
  const publicDir = path.resolve('public');
  const staticHtmlFiles = fs
    .readdirSync(publicDir)
    .filter((f) => f.endsWith('.html') && !/^google[a-z0-9]+\.html$/i.test(f))
    .sort();

  assert.ok(staticHtmlFiles.length >= 7, `Expected >= 7 static HTML files, found ${staticHtmlFiles.length}`);

  const sitemap = fs.readFileSync(path.join(publicDir, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, new RegExp(`<loc>${SITE_ORIGIN.replace(/\./g, '\\.')}/</loc>`));

  for (const filename of staticHtmlFiles) {
    const expectedLoc = `<loc>${SITE_ORIGIN}/${filename}</loc>`;
    assert.ok(sitemap.includes(expectedLoc), `sitemap.xml missing ${expectedLoc}`);
  }

  for (const spaShell of ['/roadmap', '/hsk-practice', '/vocabulary', '/writing', '/privacy-policy']) {
    assert.equal(
      sitemap.includes(`<loc>${SITE_ORIGIN}${spaShell}</loc>`),
      false,
      `sitemap.xml must not include SPA shell route ${spaShell}`
    );
  }

  const robots = fs.readFileSync(path.join(publicDir, 'robots.txt'), 'utf8');
  assert.match(robots, /Sitemap:\s*https:\/\/www\.hanzigo\.io\.vn\/sitemap\.xml/);
});

test('3. 100% of static HTML files in public/ have canonical, description, OG tags, and CTA to main app', () => {
  const publicDir = path.resolve('public');
  const staticHtmlFiles = fs
    .readdirSync(publicDir)
    .filter((f) => f.endsWith('.html') && !/^google[a-z0-9]+\.html$/i.test(f))
    .sort();

  for (const filename of staticHtmlFiles) {
    const html = fs.readFileSync(path.join(publicDir, filename), 'utf8');
    const canonicalHref = `${SITE_ORIGIN}/${filename}`;
    assert.ok(
      html.includes(`<link rel="canonical" href="${canonicalHref}"`),
      `${filename} missing canonical ${canonicalHref}`
    );
    assert.match(html, /<meta\s+name="description"\s+content="[^"]{20,}"/i, `${filename} missing meta description`);
    assert.match(html, /<meta\s+property="og:title"\s+content="[^"]+"/i, `${filename} missing og:title`);
    assert.match(html, /<meta\s+property="og:description"\s+content="[^"]+"/i, `${filename} missing og:description`);
    assert.match(html, /<meta\s+property="og:image"\s+content="https:\/\/www\.hanzigo\.io\.vn\/og-image\.png"/i, `${filename} missing og:image`);
    assert.ok(html.includes(`href="${SITE_ORIGIN}/"`), `${filename} missing CTA link to ${SITE_ORIGIN}/`);
  }
});

test('4. vercel.json enforces strict CSP compatible with Vercel Web Analytics and excludes .html/.xml rewrites', () => {
  const vercelConfig = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
  const rootBlock = vercelConfig.headers.find((h) => h.source === '/(.*)');
  assert.ok(rootBlock, 'Missing root headers block in vercel.json');

  const cspReportOnly = rootBlock.headers.find((h) => h.key.toLowerCase() === 'content-security-policy-report-only');
  assert.equal(cspReportOnly, undefined, 'Root must enforce Content-Security-Policy, not Report-Only');

  const csp = rootBlock.headers.find((h) => h.key === 'Content-Security-Policy');
  assert.ok(csp, 'Missing enforcing Content-Security-Policy header');

  const scriptSrcMatch = csp.value.match(/script-src\s+([^;]+)/i);
  const connectSrcMatch = csp.value.match(/connect-src\s+([^;]+)/i);
  assert.ok(scriptSrcMatch && scriptSrcMatch[1].includes("'self'"), 'script-src must include self');
  assert.ok(connectSrcMatch && connectSrcMatch[1].includes("'self'"), 'connect-src must include self');
  assert.doesNotMatch(scriptSrcMatch[1], /'unsafe-inline'/, 'root script-src must not allow unsafe-inline');

  const spaRewrite = vercelConfig.rewrites.find((r) => r.destination === '/index.html');
  assert.ok(spaRewrite, 'Missing SPA fallback rewrite');
  assert.match(spaRewrite.source, /html/);
  assert.match(spaRewrite.source, /xml/);

  const mainSrc = fs.readFileSync(path.resolve('src/main.jsx'), 'utf8');
  assert.match(mainSrc, /from\s+'@vercel\/analytics\/react'/);
  assert.match(mainSrc, /<Analytics\s*\/>/);
});

test('5. Serverless function count remains exactly 9 (<= 12)', () => {
  const apiFiles = listServerlessApiFiles(path.resolve('api'));
  assert.equal(apiFiles.length, 9, `Expected 9 Vercel functions, found ${apiFiles.length}: ${apiFiles.join(', ')}`);
});
