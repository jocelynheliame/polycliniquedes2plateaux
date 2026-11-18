import { mkdir, writeFile } from 'node:fs/promises';
import lighthouse from '/tmp/p2p-lighthouse/node_modules/lighthouse/core/index.js';
import puppeteer from '/tmp/p2p-lighthouse/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';

// Outils de mesure installés dans /tmp/p2p-lighthouse ; aucun paquet ajouté à l'application.
const out = 'screenshots/lighthouse';
await mkdir(out, { recursive: true });
const experiments = [
  { name: 'accueil', route: '/' },
  { name: 'la-clinique', route: '/la-clinique' },
  { name: 'contact', route: '/contact' },
];
const summaries = [];
for (const experiment of experiments) {
  const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  try {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', request => {
      if (experiment.maps === false && /maps\.google\.com|google\.com\/maps|maps\.googleapis\.com|maps\.gstatic\.com/.test(request.url())) {
        request.respond({ status: 200, contentType: 'text/html', body: '<!doctype html><html lang="fr"><title>Carte désactivée pour mesure</title><body></body></html>' });
      } else request.continue();
    });
    if (experiment.curtain === false) {
      await page.evaluateOnNewDocument(() => {
        sessionStorage.setItem('p2p-intro-vue', '1');
        const observer = new MutationObserver(() => {
          const curtain = document.querySelector('[data-intro-curtain]');
          if (curtain) { curtain.remove(); observer.disconnect(); }
        });
        observer.observe(document, { subtree: true, childList: true });
      });
    }
    const flags = { onlyCategories: ['performance', 'accessibility'], output: ['json', 'html'], logLevel: 'error' };
    const result = await lighthouse(`http://localhost:3103${experiment.route}`, flags, undefined, page);
    const reports = Array.isArray(result.report) ? result.report : [result.report];
    for (const [i, extension] of ['json', 'html'].entries()) await writeFile(`${out}/${experiment.name}.report.${extension}`, reports[i]);
    const requests = result.lhr.audits['network-requests'].details.items;
    if (!requests.some(r => r.url.includes('.css') && r.statusCode === 200)) throw Error('CSS absent : mesure invalide');
    const summary = {
      ...experiment,
      performance: result.lhr.categories.performance.score * 100,
      accessibility: result.lhr.categories.accessibility.score * 100,
      lcp: result.lhr.audits['largest-contentful-paint'].numericValue,
      tbt: result.lhr.audits['total-blocking-time'].numericValue,
      mapBytes: requests.filter(r => /maps\.google\.com|google\.com\/maps|maps\.googleapis\.com|maps\.gstatic\.com/.test(r.url)).reduce((sum, r) => sum + r.transferSize, 0),
    };
    summaries.push(summary);
    console.log(JSON.stringify(summary));
    await writeFile(`${out}/experiments.json`, JSON.stringify(summaries, null, 2));
  } finally { await browser.close(); }
}
