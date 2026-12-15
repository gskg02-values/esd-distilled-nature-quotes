/**
 * ============================================================================
 * UNIVERSAL ZERO-CONFIG SITEMAP.XML & ROBOTS.TXT GENERATOR FOR GITHUB PAGES
 * Drop alongside index.html in any repository.
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

// Optional manual override (leave blank to auto-detect on GitHub)
const MANUAL_SITE_URL = '';

const IGNORED_DIRS = new Set(['.git', '.github', 'node_modules', '.vscode', '.idea']);
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const MAX_IMAGES_PER_URL = 1000;

function resolveSiteUrl() {
  if (MANUAL_SITE_URL.trim()) {
    return MANUAL_SITE_URL.trim().replace(/\/+$/, '');
  }

  // 1. Check for a custom domain CNAME file in the repository root
  const cnamePath = path.join(__dirname, 'CNAME');
  if (fs.existsSync(cnamePath)) {
    const domain = fs.readFileSync(cnamePath, 'utf8').trim().split(/\r?\n/)[0];
    if (domain) {
      return `https://${domain.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
    }
  }

  // 2. Auto-detect from GitHub Actions environment (owner/repo)
  const ghRepo = process.env.GITHUB_REPOSITORY;
  if (ghRepo && ghRepo.includes('/')) {
    const [owner, repo] = ghRepo.split('/');
    if (repo.toLowerCase() === `${owner.toLowerCase()}.github.io`) {
      return `https://${owner}.github.io`;
    }
    return `https://${owner}.github.io/${repo}`;
  }

  return 'https://your-username.github.io/your-repo';
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function scanRepository(dir, baseDir = dir) {
  let htmlFiles = [];
  let imageFiles = [];

  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

  for (const entry of entries) {
    if (entry.name.startsWith('.') || IGNORED_DIRS.has(entry.name)) continue;

    const fullPath = path.join(dir, entry.name);
    const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');

    if (entry.isDirectory()) {
      const nested = scanRepository(fullPath, baseDir);
      htmlFiles = htmlFiles.concat(nested.htmlFiles);
      imageFiles = imageFiles.concat(nested.imageFiles);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();

      if (ext === '.html') {
        const lowerName = entry.name.toLowerCase();
        // Skip 404 pages and Google Search Console verification files
        if (lowerName === '404.html' || /^google[a-z0-9]+\.html$/i.test(lowerName)) {
          continue;
        }
        htmlFiles.push(relPath);
      } else if (IMAGE_EXTENSIONS.has(ext)) {
        imageFiles.push(relPath);
      }
    }
  }

  return { htmlFiles, imageFiles };
}

function toPageUrl(siteUrl, relHtmlPath) {
  if (relHtmlPath === 'index.html') {
    return `${siteUrl}/`;
  }
  if (relHtmlPath.endsWith('/index.html')) {
    const folderPath = relHtmlPath.slice(0, -'index.html'.length);
    return `${siteUrl}/${encodeURI(folderPath)}`;
  }
  return `${siteUrl}/${encodeURI(relHtmlPath)}`;
}

function buildFiles() {
  const siteUrl = resolveSiteUrl();
  const { htmlFiles, imageFiles } = scanRepository(__dirname);
  const today = new Date().toISOString().split('T')[0];

  // Ensure homepage is always first
  const sortedHtml = htmlFiles.sort((a, b) => {
    if (a === 'index.html') return -1;
    if (b === 'index.html') return 1;
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
  });

  if (sortedHtml.length === 0) {
    sortedHtml.push('index.html');
  }

  const imageUrls = imageFiles
    .slice(0, MAX_IMAGES_PER_URL)
    .map((relImg) => `${siteUrl}/${encodeURI(relImg)}`);

  const urlBlocks = sortedHtml.map((relHtml, index) => {
    const loc = escapeXml(toPageUrl(siteUrl, relHtml));

    // Attach gallery/site images to the primary homepage <url> entry
    if (index === 0 && imageUrls.length > 0) {
      const imageTags = imageUrls
        .map((imgUrl) => `    <image:image>\n      <image:loc>${escapeXml(imgUrl)}</image:loc>\n    </image:image>`)
        .join('\n');

      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n${imageTags}\n  </url>`;
    }

    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`;
  });

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks.join('\n')}
</urlset>
`;

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(__dirname, 'robots.txt'), robotsTxt, 'utf8');

  console.log(`Site URL: ${siteUrl}`);
  console.log(`Indexed ${sortedHtml.length} page(s) and ${imageUrls.length} image(s).`);
}

buildFiles();