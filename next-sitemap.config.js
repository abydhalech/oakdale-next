// Real content-change dates. Update a date only when that page's content changes.
const LASTMOD = {
  '/': '2026-12-14',
  '/areas/bolton': '2026-12-14',
  '/services/minibus-with-driver-hire': '2026-12-14',
  '/services/airport-transfers-manchester,-liverpool,-leeds-bradford': '2026-11-26',
  '/services/wedding-transport-hire': '2026-11-26',
  '/services/private-hire-for-family-events': '2026-11-26',
  '/services/day-trips-and-excursions': '2026-11-26',
  '/services/group-nights-out-transport': '2026-11-26',
};

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://oakdaletravel.co.uk',
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  // Do not report the deployment time as the content modification time.
  // lastmod comes only from the LASTMOD list above.
  autoLastmod: false,
  transform: async (config, path) => ({
    loc: path,
    changefreq: config.changefreq,
    priority: config.priority,
    ...(LASTMOD[path] && { lastmod: LASTMOD[path] }),
  }),
  // A retired coach URL permanently redirects to the minibus page and must not appear in the sitemap.
  exclude: [
    '/404',
    '/thank-you',
    '/services/coach-hire-33-seater-small-and-medium-groups',
    // Generic placeholder pages have near-identical content and are noindex.
    '/services/school-transport-services',
    '/services/adult-social-care-transport',
    '/services/contract-transport-services-schools-&-councils',
    '/services/corporate-travel-and-events',
    '/services/sports-team-travel',
    '/services/stag-and-hen-party-transport',
    '/services/holiday-transfers-uk-destinations',
  ],
};
