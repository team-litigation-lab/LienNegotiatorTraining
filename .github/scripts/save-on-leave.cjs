// A change made just before the trainee leaves is saved. The page saves a moment after the last change (the record 300 ms,
// the work 600 ms); an answer typed and then ← Training Directory clicked, or Sign out pressed, inside that moment used to be
// lost. The saves still waiting go at once when the page is left (pagehide) and before Sign out drops the token.
// Usage: node .github/scripts/save-on-leave.cjs http://localhost:8787/   (server.mjs with PORTAL_SSO_SECRET=ci-portal)
const { chromium } = require('playwright');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');

const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ticket = (t) => { const p = b64u(JSON.stringify(Object.assign({ p: 'LIEN NEGOTIATION' }, t))); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  // no Canva, Google or Portal in CI: the Training Directory link lands on a stub page
  await ctx.route(/canva\.com|drive\.google\.com|fonts\.(googleapis|gstatic)\.com|pages\.dev/, (r) => r.fulfill(/\.js(\?|$)/.test(r.request().url()) ? { status: 200, contentType: 'text/javascript', body: '' } : { status: 200, contentType: 'text/html', body: '<p>Training Directory</p>' }));
  const p = await ctx.newPage();
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  const signIn = async () => { await p.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Sav', last: 'Onleave', b: 'B100926', exp: Date.now() + 300000 }))); await p.waitForFunction(() => window.state && state.progress && state.traineeId); };
  const questions = async () => {
    await p.evaluate(() => { state.dayNum = 3; state.step = stepsOf(COURSE.days[2]).findIndex((s) => s.module && s.module.id === 'd3-questions'); goto('player'); });
    await p.waitForSelector('.qa-list textarea');
  };
  const saved = async () => { await signIn(); return p.evaluate(async () => JSON.parse((await api('/api/storage/get', { key: 'progress:' + state.traineeId })).value || '{}').answers || {}); };

  await signIn(); await questions();
  await p.locator('.qa-list textarea').first().fill('Typed just before leaving for the Training Directory.');
  await p.click('.nav-out');   // straight away: inside the 600 ms the save waits
  await p.waitForURL(/pages\.dev/);
  assert.deepEqual((await saved())['d3-questions'], ['Typed just before leaving for the Training Directory.'], 'the answer typed before leaving is saved');

  await questions();
  await p.locator('.qa-list textarea').nth(1).fill('Typed just before signing out.');
  await p.click('.nav button:has-text("Sign out")');
  await p.waitForSelector('#gate-box');
  assert.equal((await saved())['d3-questions'][1], 'Typed just before signing out.', 'the answer typed before Sign out is saved');

  await browser.close();
  if (errors.length) { console.error('Page errors:\n' + errors.join('\n')); process.exit(1); }
  console.log('OK: a change made just before leaving or signing out is saved.');
})().catch((e) => { console.error(e); process.exit(1); });
