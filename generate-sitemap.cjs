const fs = require('fs');
const path = require('path');

/**
 * Static Sitemap Generator
 * Generates sitemap.xml based on the same routes used for pre-rendering.
 * This avoids the need for crawling and ensures the sitemap is always up to date.
 */

const BASE_URL = 'https://tinttekplus.com';


// Files whose content makes up each page. A page's <lastmod> is the date of
// the last git commit touching any of them, so it only moves when the page
// really changed. (Stamping every URL with the build date teaches Google to
// ignore lastmod, which slows down crawling of new and updated pages.)
const SRC = {
  home: [
    'src/App.jsx',
    'src/components/hero',
    'src/components/landing',
  ],
  services: ['src/components/ServicesPage.jsx'],
  gallery: ['src/components/sub-pages/Gallery.jsx'],
  support: ['src/components/sub-pages/FAQ.jsx'],
  blogs: ['src/components/Blog.jsx', 'src/data/blogData.jsx'],
  privacy: ['src/components/PrivacyPolicy.jsx'],
  city: ['src/components/CityPage.jsx', 'src/data/cityData.js', 'src/data/citySeoContent.js'],
  tesla: ['src/components/TeslaModelPage.jsx', 'src/data/teslaModelData.js'],
  brand: ['src/components/BrandPage.jsx', 'src/data/brandData.js', 'src/data/brandSeoContent.js'],
  tintLaws: ['src/components/TintLaws.jsx'],
  videos: ['src/components/VideosPage.jsx', 'src/data/videoData.js'],
};

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'monthly', src: SRC.home },
  { path: '/services/vehicle-window-tinting', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/tesla-window-tinting', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/commercial-window-tinting', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/residential-window-tinting', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/vehicle-paint-correction', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/vehicle-paint-protection', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/headlight-services', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/ceramic-coating', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/services/windshield-protection-film', priority: '0.8', changefreq: 'monthly', src: SRC.services },
  { path: '/gallery', priority: '0.8', changefreq: 'monthly', src: SRC.gallery },
  { path: '/support', priority: '0.8', changefreq: 'monthly', src: SRC.support },
  { path: '/blogs', priority: '0.8', changefreq: 'monthly', src: SRC.blogs },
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
  { path: '/privacy-policy', priority: '0.5', changefreq: 'yearly', src: SRC.privacy },
  // City landing pages
  { path: '/locations/plano', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/frisco', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/richardson', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/mesquite', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/rowlett', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/sachse', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/wylie', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/murphy', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/allen', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/mckinney', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/carrollton', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  { path: '/locations/addison', priority: '0.9', changefreq: 'monthly', src: SRC.city },
  // Tesla model pages
  { path: '/tesla/model-3', priority: '0.8', changefreq: 'monthly', src: SRC.tesla },
  { path: '/tesla/model-y', priority: '0.8', changefreq: 'monthly', src: SRC.tesla },
  { path: '/tesla/model-s', priority: '0.8', changefreq: 'monthly', src: SRC.tesla },
  { path: '/tesla/model-x', priority: '0.8', changefreq: 'monthly', src: SRC.tesla },
  { path: '/tesla/cybertruck', priority: '0.8', changefreq: 'monthly', src: SRC.tesla },
  // Brand pages
  { path: '/brands/llumar', priority: '0.8', changefreq: 'monthly', src: SRC.brand },
  { path: '/brands/stek', priority: '0.8', changefreq: 'monthly', src: SRC.brand },
  { path: '/brands/gtechniq', priority: '0.8', changefreq: 'monthly', src: SRC.brand },
  { path: '/brands/exoshield', priority: '0.8', changefreq: 'monthly', src: SRC.brand },
  // Texas tint laws
  { path: '/texas-window-tint-laws', priority: '0.9', changefreq: 'yearly', src: SRC.tintLaws },
  // Interactive tint / PPF viewers
  { path: '/simulators/vehicle-window-tinting', priority: '0.6', changefreq: 'monthly', src: ['src/components/simulators/VehicleSimulatorPage.jsx'] },
  { path: '/simulators/tesla-window-tinting', priority: '0.6', changefreq: 'monthly', src: ['src/components/simulators/TeslaSimulatorPage.jsx'] },
  { path: '/simulators/vehicle-paint-protection', priority: '0.6', changefreq: 'monthly', src: ['src/components/simulators/PPFpage.jsx'] },
  { path: '/simulators/commercial-window-tinting', priority: '0.6', changefreq: 'monthly', src: ['src/components/simulators/CommercialSimulator.jsx'] },
  { path: '/simulators/residential-window-tinting', priority: '0.6', changefreq: 'monthly', src: ['src/components/simulators/ResidentialSimulator.jsx'] },
  // Video hub (watch pages are appended from src/data/videoData.js below)
  { path: '/videos', priority: '0.7', changefreq: 'monthly', src: SRC.videos },
];

const { execFileSync } = require('child_process');

// Git history is only trustworthy in a full clone: in a shallow clone every
// file appears to date from the single fetched commit.
const HAS_FULL_HISTORY = (() => {
  try {
    return execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: __dirname })
      .toString().trim() === 'false';
  } catch {
    return false;
  }
})();

// YYYY-MM-DD of the last commit touching any of `files`, or null if unknown.
// Without a trustworthy date we omit <lastmod> entirely (allowed by the
// sitemap protocol) rather than guess.
function gitLastModified(files) {
  if (!HAS_FULL_HISTORY || !files || files.length === 0) return null;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { cwd: __dirname })
      .toString().trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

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
  if (!HAS_FULL_HISTORY) {
    console.warn('⚠️  No full git history — omitting <lastmod> for pages without a fixed date.');
  }
  const sitemapEntries = routes.map(({ path, priority, changefreq, lastmod, src, video }) => {
    const url = `${BASE_URL}${path === '/' ? '' : path}`;
    const date = lastmod || gitLastModified(src);
    return `  <url>
    <loc>${url}</loc>${date ? `
    <lastmod>${date}</lastmod>` : ''}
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
