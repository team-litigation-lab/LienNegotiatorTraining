// Every step fits on one screen and fills it, as in the CM course (the stage takes the window's width and height): at 1366×768, 1920×1080 and 1280×720, each day's Objectives page
// ends with its Start bar inside the window, and every step of the day (the Training Agenda, each module, Day complete)
// ends with its Previous / Next bar inside the window. The deck and video frames are stubbed. Each size is checked for a
// trainee and for a trainer (a trainer's side panel also holds the 🔒 Trainer notes, which made Day 3's Day complete step
// run 5px below a 1280×720 window).
// Usage: node .github/scripts/fit.cjs http://localhost:8787/   (server.mjs with PORTAL_SSO_SECRET=ci-portal, MASTER_ADMIN_PASSWORD=ci-admin)
const { chromium } = require('playwright');
const crypto = require('node:crypto');

const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// A Portal ticket names the program it is for (p, its topic key: the Portal's makeTicket); p: undefined leaves it out.
const PORTAL_TOPIC = 'LIEN NEGOTIATION';
const ticket = (t) => { const p = b64u(JSON.stringify(Object.assign({ p: PORTAL_TOPIC }, t))); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };
const bottom = (p, sel) => p.evaluate((s) => document.querySelector(s).getBoundingClientRect().bottom, sel);

// ▶ Next: a 🎯 Skill Activity's Next opens that activity in the 🧪 Practice Lab (the step moves on), and the walk-through comes back to the lesson
const nextStep = async (pg) => {
  const act = await pg.locator('.stage-activity').count(), want = act ? await pg.evaluate(() => stepsOf(dayByNum(state.dayNum))[state.step].module.id) : null;
  await pg.click('.next-btn');
  if (act) { if (!(await pg.evaluate((w) => state.view === 'lab' && state.labId === w, want))) throw new Error('a Skill Activity\'s Next opens its own activity in the Practice Lab'); await pg.click('.lab-backbar .back-link'); await pg.waitForSelector('.player-bar'); }
  if (await pg.locator('.stage-kb').count() && !/api\/launch\?tool=kb/.test(await pg.getAttribute('.kb-btn', 'href'))) throw new Error('the Knowledge Base step links the Knowledge Base');
};
(async () => {
  const browser = await chromium.launch();
  const fail = [];
  for (const who of ['trainee', 'trainer']) for (const size of [{ width: 1366, height: 768 }, { width: 1920, height: 1080 }, { width: 1280, height: 720 }]) {
    const vp = size, ctx = await browser.newContext({ viewport: vp }), p = await ctx.newPage();
    await p.route(/canva\.com|drive\.google\.com|fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'stub' }));
    if (who === 'trainer') {   // a direct visit: the admin password (server.mjs with MASTER_ADMIN_PASSWORD=ci-admin)
      await p.goto(BASE);
      await p.waitForSelector('#gate-apass');
      await p.fill('#gate-apass', 'ci-admin');
      await p.click('#gate-box .go');
    } else await p.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Fit', last: 'Check' + vp.width, b: 'B100926', exp: Date.now() + 300000 })));
    await p.waitForSelector('.day-card');
    for (const n of await p.$$eval('.day-card', (els) => els.map((e) => e.id.replace('day-', '')))) {
      await p.click(`#day-${n} .module-start-btn`);
      await p.waitForSelector('.obj-list');
      if ((await bottom(p, '.stage-bar')) > vp.height) fail.push(`${who} ${vp.width}×${vp.height} Day ${n} Objectives: the Start bar is below the window`);
      await p.click('.stage-bar .btn-primary');
      await p.waitForSelector('.stage');
      const total = Number((await p.textContent('.step-count')).match(/of (\d+)/)[1]);
      for (let i = 1; i <= total; i++) {
        if ((await bottom(p, '.player-bar')) > vp.height) fail.push(`${who} ${vp.width}×${vp.height} Day ${n} step ${i}: the Previous / Next bar is below the window`);
        const fillW = await p.evaluate(() => document.querySelector('.stage').getBoundingClientRect().width / window.innerWidth);
        const gap = vp.height - (await bottom(p, '.player-bar'));
        if (fillW < 0.7) fail.push(`${who} ${vp.width}×${vp.height} Day ${n} step ${i}: the stage is only ${Math.round(fillW * 100)}% of the window's width`);
        if (gap > 70) fail.push(`${who} ${vp.width}×${vp.height} Day ${n} step ${i}: ${Math.round(gap)}px left empty under the player (it should fill the window)`);
        if (i < total) await nextStep(p);
      }
      await p.click('.nav button:has-text("Dashboard")');
      await p.waitForSelector('.day-card');
    }
    await ctx.close();
  }
  await browser.close();
  if (fail.length) { console.error(fail.join('\n')); process.exit(1); }
  console.log('OK: every step fits on one screen.');
})().catch((e) => { console.error(e); process.exit(1); });
