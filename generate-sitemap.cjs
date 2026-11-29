const fs = require('fs');
const path = require('path');

/**
 * Static Sitemap Generator
 * Generates sitemap.xml based on the same routes used for pre-rendering.
 * This avoids the need for crawling and ensures the sitemap is always up to date.
 */

const BASE_URL = 'https://tinttekplus.com';

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/services/vehicle-window-tinting', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/tesla-window-tinting', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/commercial-window-tinting', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/residential-window-tinting', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/vehicle-paint-correction', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/vehicle-paint-protection', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/headlight-services', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/ceramic-coating', priority: '0.8', changefreq: 'monthly' },
  { path: '/services/windshield-protection-film', priority: '0.8', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.8', changefreq: 'monthly' },
  { path: '/support', priority: '0.8', changefreq: 'monthly' },
  { path: '/blogs', priority: '0.8', changefreq: 'monthly' },
  { path: '/blog/llumar-vs-xpel-window-tint-dallas', priority: '0.7', changefreq: 'yearly', lastmod: '2025-05-02' },
  { path: '/blog/5-reasons-tint-car-windows-dallas-tx', priority: '0.7', changefreq: 'yearly', lastmod: '2025-06-22' },
  { path: '/blog/residential-window-tinting-benefits-dfw', priority: '0.7', changefreq: 'yearly', lastmod: '2025-08-24' },
  { path: '/blog/paint-protection-film-dallas-texas', priority: '0.7', changefreq: 'yearly', lastmod: '2025-08-30' },
  { path: '/blog/headlight-restoration-protection-film-garland-tx', priority: '0.7', changefreq: 'yearly', lastmod: '2026-06-28' },
  { path: '/blog/headlight-tinting-protection-plano-tx', priority: '0.7', changefreq: 'yearly', lastmod: '2026-07-18' },
  { path: '/blog/ceramic-coating-dallas-tx-gtechniq', priority: '0.7', changefreq: 'yearly', lastmod: '2026-07-13' },
  { path: '/blog/ceramic-coating-frisco-tx', priority: '0.7', changefreq: 'yearly', lastmod: '2026-09-28' },
  { path: '/blog/paint-correction-plano-tx', priority: '0.7', changefreq: 'yearly', lastmod: '2026-07-06' },
  { path: '/blog/ceramic-coating-garland-tx', priority: '0.7', changefreq: 'yearly', lastmod: '2026-08-31' },
  { path: '/blog/tesla-model-3-window-tint-richardson-tx', priority: '0.7', changefreq: 'yearly', lastmod: '2026-11-23' },
  { path: '/privacy-policy', priority: '0.5', changefreq: 'yearly' },
  // City landing pages
  { path: '/locations/plano', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/frisco', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/richardson', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/mesquite', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/rowlett', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/sachse', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/wylie', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/murphy', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/allen', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/mckinney', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/carrollton', priority: '0.9', changefreq: 'monthly' },
  { path: '/locations/addison', priority: '0.9', changefreq: 'monthly' },
  // Tesla model pages
  { path: '/tesla/model-3', priority: '0.8', changefreq: 'monthly' },
  { path: '/tesla/model-y', priority: '0.8', changefreq: 'monthly' },
  { path: '/tesla/model-s', priority: '0.8', changefreq: 'monthly' },
  { path: '/tesla/model-x', priority: '0.8', changefreq: 'monthly' },
  { path: '/tesla/cybertruck', priority: '0.8', changefreq: 'monthly' },
  // Brand pages
  { path: '/brands/llumar', priority: '0.8', changefreq: 'monthly' },
  { path: '/brands/stek', priority: '0.8', changefreq: 'monthly' },
  { path: '/brands/gtechniq', priority: '0.8', changefreq: 'monthly' },
  { path: '/brands/exoshield', priority: '0.8', changefreq: 'monthly' },
  // Texas tint laws
  { path: '/texas-window-tint-laws', priority: '0.9', changefreq: 'yearly' },
  // Video hub (watch pages are appended from src/data/videoData.js below)
  { path: '/videos', priority: '0.7', changefreq: 'monthly' },
];

const TODAY = new Date().toISOString().split('T')[0];

const xmlEscape = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

// "PT1M9S" -> 69
const isoToSeconds = (iso) => {
  const m = /PT(?:(\d+)M)?(?:(\d+)S)?/.exec(iso) || [];
  return Number(m[1] || 0) * 60 + Number(m[2] || 0);
};

// Video watch pages, each with a <video:video> entry so Google can find the
// video directly (https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps).
async function loadVideoRoutes() {
  const { pathToFileURL } = require('url');
  const dataFile = path.join(__dirname, 'src', 'data', 'videoData.js');
  const { videos } = await import(pathToFileURL(dataFile).href);
  return videos.map((v) => ({
    path: `/videos/${v.slug}`,
    priority: '0.6',
    changefreq: 'yearly',
    lastmod: v.uploadDate.split('T')[0],
    video: v,
  }));
}

function videoTag(v) {
  return `
    <video:video>
      <video:thumbnail_loc>${BASE_URL}${encodeURI(v.poster)}</video:thumbnail_loc>
      <video:title>${xmlEscape(v.title)}</video:title>
      <video:description>${xmlEscape(v.metaDescription)}</video:description>
      <video:content_loc>${BASE_URL}${encodeURI(v.file)}</video:content_loc>
      <video:duration>${isoToSeconds(v.duration)}</video:duration>
      <video:publication_date>${v.uploadDate}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`;
}

async function generateSitemap() {
  console.log('🚀 Generating sitemap.xml...');

  const routes = [...ROUTES, ...(await loadVideoRoutes())];
  const sitemapEntries = routes.map(({ path, priority, changefreq, lastmod, video }) => {
    const url = `${BASE_URL}${path === '/' ? '' : path}`;
    return `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod || TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${video ? videoTag(video) : ''}
  </url>`;
  }).join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${sitemapEntries}
</urlset>`;

  const publicPath = path.join(__dirname, 'public', 'sitemap.xml');
  const distPath = path.join(__dirname, 'dist', 'sitemap.xml');

  // Save to public folder (for future builds)
  fs.writeFileSync(publicPath, sitemapXml, 'utf-8');
  console.log(`✅ Saved to ${publicPath}`);

  // Also save to dist folder (if it exists) so it's included in the current deployment
  if (fs.existsSync(path.join(__dirname, 'dist'))) {
    fs.writeFileSync(distPath, sitemapXml, 'utf-8');
    console.log(`✅ Saved to ${distPath}`);
  }
}

generateSitemap().catch((error) => {
  console.error('❌ Error generating sitemap:', error);
  process.exit(1);
});
