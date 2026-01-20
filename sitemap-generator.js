const fs = require('fs');
const path = require('path');

// We will mock the slug list since we want this to be a standalone script run during build
// In a real next.js world, we'd use next-sitemap, but for our 'Massive Portal' rygor, 
// we want a deterministic script that reads our DNA.

async function generateSitemap() {
    console.log("📦 GNERATING SITEMAP FOR 50+ PAGES...");

    const baseUrl = 'https://ice-service.pl';
    // This matches our dna-factory output
    const staticRoutes = ['', '/serwis', '/montaz', '/naprawa', '/projekt', '/pompy-ciepla'];

    // For production, this script would import the DNA.json and map it.
    // Given the current standalone constraint, we use a regex pattern of our intended growth.
    const brands = ['samsung', 'daikin', 'panasonic', 'gree', 'rotenso'];
    const locations = ['krakow', 'skawina', 'wieliczka', 'zabierzow', 'niepolomice', 'myslenice', 'zielonki', 'liszki', 'mogilany', 'swiatniki-gorne'];

    const urls = [
        ...staticRoutes,
        ...brands.map(b => `/naprawa/${b}`),
        ...locations.map(l => `/montaz-klimatyzacji-${l}`),
        '/naprawa/cieknie-woda',
        '/naprawa/nieprzyjemny-zapach'
    ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.map(url => `
    <url>
      <loc>${baseUrl}${url}</loc>
      <changefreq>weekly</changefreq>
      <priority>${url === '' ? '1.0' : '0.8'}</priority>
    </url>`).join('')}
</urlset>`;

    fs.writeFileSync(path.join(__dirname, 'public/sitemap.xml'), sitemap);
    console.log("✅ SITEMAP.XML GENERATED WITH " + urls.length + " ENTRIES.");
}

generateSitemap();
