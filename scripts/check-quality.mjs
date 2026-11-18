import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const base = process.env.SITE_URL || 'http://localhost:3103';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const report = { pages: [], keyboard: [], contactTiming: {}, errors: [] };
const routes = [['/', 'audit-accueil'], ['/contact', 'contact-production'], ['/la-clinique', 'la-clinique-v1']];
const watch = page => {
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') report.errors.push({ text: m.text(), location: m.location() }); });
  page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) report.errors.push(`${r.status()} ${r.url()}`); });
};
const focusVisible = async page => page.evaluate(() => {
  const e = document.activeElement, s = getComputedStyle(e), b = e.getBoundingClientRect();
  return { text: e.textContent, outline: s.outlineStyle, width: s.outlineWidth, top: b.top, bottom: b.bottom };
});
try {
  for (const [route, folder] of routes) {
    await mkdir(`screenshots/${folder}`, { recursive: true });
    for (const width of [375, 768, 1024, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 950 }, reducedMotion: 'reduce' });
      const page = await context.newPage(); watch(page);
      assert.equal((await page.goto(`${base}${route}`, { waitUntil: 'networkidle' })).status(), 200);
      await page.evaluate(async () => {
        for (const img of document.images) img.loading = 'eager';
        await Promise.all([...document.images].map(i => i.decode()));
        await document.fonts.ready;
      });
      const metrics = await page.evaluate(() => ({
        viewport: innerWidth, documentWidth: document.documentElement.scrollWidth,
        h1: document.querySelectorAll('h1').length,
        brokenImages: [...document.images].filter(i => !i.naturalWidth).map(i => i.src),
        animations: document.getAnimations().filter(a => a.playState === 'running').length,
        invisibleReveals: [...document.querySelectorAll('main [data-reveal]')].filter(e => +getComputedStyle(e).opacity < .99).length,
        css: [...document.styleSheets].filter(s => s.href?.includes('_next')).map(s => s.href),
      }));
      assert.equal(metrics.documentWidth, width); assert.equal(metrics.h1, 1);
      assert.deepEqual(metrics.brokenImages, []); assert.equal(metrics.animations, 0); assert.equal(metrics.invisibleReveals, 0);
      assert(metrics.css.length);
      assert(await page.getByText(/Proposition de design non officielle/).first().isVisible());
      await page.screenshot({ path: `screenshots/${folder}/${width}-hero.png` });
      await page.screenshot({ path: `screenshots/${folder}/${width}-complet.png`, fullPage: true });
      if (route === '/la-clinique') {
        for (const id of ['gerant', 'team-title', 'quality-title']) assert(await page.locator(`#${id}`).isVisible());
        assert.equal(await page.locator('footer [aria-current="page"]').innerText(), 'La clinique');
        assert.equal(await page.locator('main img[src*="gerant"]').count(), 1);
      }
      report.pages.push({ route, width, ...metrics });
      await context.close();
      console.log(`${route} ${width}px : OK`);
    }
  }

  for (const reducedMotion of ['reduce', 'no-preference']) for (const width of [375, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 950 }, reducedMotion });
    const page = await context.newPage(); watch(page);
    await page.goto(base, { waitUntil: 'networkidle' });
    if (reducedMotion === 'no-preference') await page.waitForTimeout(1800);
    if (width === 375) {
      const menu = page.locator('button[aria-controls="menu-mobile"]');
      await menu.focus(); await page.keyboard.press('Enter');
      assert.equal(await menu.getAttribute('aria-expanded'), 'true');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'La clinique');
      assert.notEqual((await focusVisible(page)).outline, 'none');
      await page.keyboard.press('Escape');
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      assert(await menu.evaluate(e => e === document.activeElement));
      await page.keyboard.press('Enter'); await page.keyboard.press('Enter');
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    }
    const tabs = page.getByRole('tab');
    // Sur mobile les onglets sont sous le détail du service : on amène la liste d'onglets au centre.
    await page.locator('#specialites [role=tablist]').evaluate(e => e.scrollIntoView({ block: 'center' }));
    // L'apparition échelonnée des 12 onglets dure ~1,3 s : tant qu'ils sont invisibles, ils ne peuvent pas recevoir le focus.
    if (reducedMotion === 'no-preference') await page.waitForTimeout(1700);
    await tabs.first().focus();
    for (const [key, index] of [['ArrowRight', 1], ['End', 11], ['Home', 0], ['ArrowLeft', 11], ['ArrowRight', 0]]) {
      await page.keyboard.press(key);
      assert.equal(await tabs.nth(index).getAttribute('aria-selected'), 'true');
      assert(await tabs.nth(index).evaluate(e => e === document.activeElement));
      assert.notEqual((await focusVisible(page)).outline, 'none');
      const position = await focusVisible(page);
      assert(position.top >= 120 && position.bottom <= 950, 'Onglet masqué par le header ou hors écran');
    }
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('role')), 'tabpanel');
    const questions = page.locator('#faq summary');
    await page.locator('#faq').scrollIntoViewIfNeeded();
    if (reducedMotion === 'no-preference') await page.waitForTimeout(1100);
    for (let i = 0; i < await questions.count(); i++) {
      await questions.nth(i).focus();
      await page.keyboard.press('Enter');
      assert(await questions.nth(i).evaluate(e => e.parentElement.open));
      await page.keyboard.press('Space');
      assert(!(await questions.nth(i).evaluate(e => e.parentElement.open)));
      assert.notEqual((await focusVisible(page)).outline, 'none');
    }
    report.keyboard.push({ width, reducedMotion, menu: width === 375 ? 'Enter/Escape/focus OK' : 'desktop', tabs: 'flèches/Home/End OK', faq: 'six accords Enter/Space OK' });
    await context.close();
  }

  const context = await browser.newContext({ viewport: { width: 375, height: 950 } });
  await context.addInitScript(() => {
    window.__opacity = [];
    const start = performance.now();
    const timer = setInterval(() => {
      const title = document.querySelector('h1');
      if (title) window.__opacity.push({ ms: performance.now() - start, opacity: +getComputedStyle(title).opacity });
      if (performance.now() - start > 5000) clearInterval(timer);
    }, 25);
  });
  const page = await context.newPage(); watch(page);
  const session = await context.newCDPSession(page);
  await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.goto(`${base}/contact`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(5200);
  const samples = await page.evaluate(() => window.__opacity);
  const pale = samples.filter(s => s.opacity < .98);
  const paleDuration = pale.length ? pale.at(-1).ms - pale[0].ms : 0;
  report.contactTiming = { cpuSlowdown: 4, paleDuration, first: samples[0], last: samples.at(-1), samples };
  assert(paleDuration < 1500, `Titre pâle pendant ${paleDuration} ms`);
  await page.screenshot({ path: 'screenshots/contact-production/375-mouvement-normal.png' });
  await context.close();

  for (const reducedMotion of ['no-preference', 'reduce']) for (const route of ['/', '/contact', '/la-clinique']) {
    const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion, viewport: { width: 375, height: 950 } });
    const page = await context.newPage(); watch(page);
    await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(3200);
    assert(await page.locator('h1').isVisible());
    assert.equal(await page.locator('h1').evaluate(e => +getComputedStyle(e).opacity), 1);
    if (route === '/') {
      const curtain = await page.locator('[data-intro-curtain]').evaluate(e => ({ opacity: +getComputedStyle(e).opacity, display: getComputedStyle(e).display, pointerEvents: getComputedStyle(e).pointerEvents }));
      assert(curtain.display === 'none' || curtain.opacity < .01); assert.equal(curtain.pointerEvents, 'none');
      assert(await page.locator('[data-hero-content] a.btn-primary').evaluate(e => {
        const box = e.getBoundingClientRect();
        return e.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
      }), 'Le rideau sans JavaScript ne doit pas intercepter les clics de rendez-vous');
    }
    const folder = routes.find(r => r[0] === route)[1];
    await page.screenshot({ path: `screenshots/${folder}/375-sans-javascript-${reducedMotion}.png`, fullPage: true });
    await context.close();
  }
  const clinicContext = await browser.newContext({ viewport: { width: 375, height: 950 }, reducedMotion: 'reduce' });
  const clinicPage = await clinicContext.newPage(); watch(clinicPage);
  await clinicPage.goto(`${base}/la-clinique`, { waitUntil: 'networkidle' });
  const expectedLinks = await clinicPage.locator('main a').evaluateAll(links => links.map(a => a.href));
  const reached = [];
  for (let step = 0; step < 30; step++) {
    await clinicPage.keyboard.press('Tab');
    const item = await clinicPage.evaluate(() => {
      const e = document.activeElement, s = getComputedStyle(e);
      return { href: e.href, main: !!e.closest('main'), outline: s.outlineStyle };
    });
    if (item.main && item.href) { assert.notEqual(item.outline, 'none'); reached.push(item.href); }
  }
  assert(expectedLinks.every(href => reached.includes(href)), 'Tous les liens du contenu institutionnel doivent être accessibles au clavier');
  report.clinicKeyboard = { expectedLinks, reached };
  await clinicContext.close();
  assert.deepEqual(report.errors, []);
  report.status = 'passed';
} finally {
  await writeFile('screenshots/quality-verification.json', JSON.stringify(report, null, 2));
  await browser.close();
}
