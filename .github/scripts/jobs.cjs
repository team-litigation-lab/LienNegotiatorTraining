// 🧰 The Practice Lab's hands-on jobs (js/cs-jobs.js): the autograder audited on every case a trainer can assign.
// For each case: a fresh desk scores 0 on every job; each step's credit comes from its own work and nothing else; a
// request that bounced (no client name / DOL) earns nothing; mail that arrives later never lowers a step; each job step
// reads the same share as the matching line of the Lien Desk's own grader (Case Activity); the score lands on the
// practice record with its steps; and the Scorecard explains a job by its steps (not as questions answered).
// Usage: node .github/scripts/jobs.cjs http://localhost:8787/   (server.mjs with PORTAL_SSO_SECRET=ci-portal)
const { chromium } = require('playwright');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const BASE = process.argv[2] || 'http://localhost:8787/';
const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const ticket = (t) => { const p = b64u(JSON.stringify(t)); return `${p}.${b64u(crypto.createHmac('sha256', 'portal-sso:ci-portal').update(p).digest())}`; };

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = []; p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(BASE + '?ticket=' + encodeURIComponent(ticket({ first: 'Gia', last: 'Grader', b: 'B100926', exp: Date.now() + 600000 })));
  await p.waitForSelector('.day-card');
  const sims = await p.evaluate(() => COURSE.days.flatMap((d) => d.modules).filter((m) => CSJobs.has(m)).map((m) => m.sim));
  assert.ok(sims.length >= 4, 'the Practice Lab is made of hands-on jobs');
  const cases = await p.evaluate(() => LNDesk.cases.map((c) => c.id));
  assert.ok(cases.length >= 12, 'every case');

  for (const id of cases) {
    const r = await p.evaluate(({ id }) => {
      // a fresh desk on this case
      state.deskAssign = id; state.progress.desk = { cases: {} }; state.progress.practice = {};
      const mods = COURSE.days.flatMap((d) => d.modules).filter((m) => CSJobs.has(m));
      const by = (sim) => mods.find((m) => m.sim === sim);
      const sc = (sim) => (by(sim) ? CSJobs.score(by(sim)) : null);
      const steps = (sim) => (by(sim) ? CSJobs.result(by(sim)).steps.map((s) => Math.round(s.g * 1000) / 1000) : null);
      const at = (sim, i) => { const t = steps(sim); return t ? t[i] : null; };
      const x = LNDesk.job(), w = x.w, c = x.c, out = {};
      out.fresh = mods.map((m) => [m.sim, CSJobs.score(m), CSJobs.result(m).steps.filter((s) => s.na).length]);
      // 📁 reading the file: the release(s), then every document on file
      c.settlements.forEach((s) => { w.viewed['release-' + s.type] = true; });
      out.lv1AfterRelease = steps('lv1-sim'); out.settleAfterRelease = sc('settlement');
      x.docs.forEach((d) => { w.viewed[d.id] = true; });
      out.lv1AfterDocs = steps('lv1-sim');
      // a request that bounced: an email to a provider with no client name or DOL earns nothing
      const p0 = c.payees[0];
      w.mail.push({ id: 'o1', dir: 'out', to: p0.email, subject: 'balance', body: 'current balance please' });
      w.mail.push({ id: 'i1', dir: 'in', fromEmail: p0.email, subject: 'RE: balance', body: 'We were unable to locate this account.' });
      out.lvAfterBounce = steps('lv');
      // ✉️ each balance verified (routed and answered), then the out-of-date ones updated
      c.payees.forEach((q) => { w.got.verified = w.got.verified || {}; w.got.verified[q.id] = true; });
      out.lvAfterVerified = steps('lv'); out.plansAfterVerified = steps('plans');
      x.outdated.forEach((q) => { w.got.corrected[q.id] = true; });
      out.lvAfterCorrected = steps('lv');
      // later mail (with an attachment) arrives: nothing already done goes down
      w.mail.push({ id: 'i2', dir: 'in', fromEmail: p0.email, subject: 'RE: statement', body: 'Please see the attached.', att: [{ kind: 'doc', ref: 'corrected-' + p0.id, name: 'Updated Itemized Statement' }] });
      out.lv1AfterMail = steps('lv1-sim');
      // 📊 the sheet checks, against the desk's own grade lines
      w.checks.initial = { passed: 3, total: 4, ok: false }; w.checks.final = { passed: 2, total: 5, ok: false };
      const g2 = LNDesk.grade('day2').items, g3 = LNDesk.grade('day3').items;
      const item = (g, re) => { const i = g.find((t) => re.test(t.label)); return Math.round((i.got / i.max) * 1000) / 1000; };
      out.align = {
        initial: [at('plans', 1), item(g2, /initial Net Sheet/)],   // (Day 1's job has no Net Sheet)
        final: [at('negotiation', 1), at('disbursement', 0), item(g3, /final Net Sheet/)],
      };
      // the release round-trip, the reduction answers, the client
      w.got.releaseSent = true; w.got.exec = true;
      out.settle = sc('settlement'); out.align.release = [at('settlement', 1), item(LNDesk.grade('day2').items, /Release\(s\) sent/)];
      x.reducible.forEach((q, i) => { if (i % 2 === 0) { w.got.answered[q.id] = true; w.got.approved[q.id] = 100; } });
      const g3b = LNDesk.grade('day3').items;
      out.align.answered = [at('negotiation', 0), at('hs5-sim', 1), item(g3b, /Reduction Requests sent and answered/)];
      w.got.clientSent = true;
      out.disbSent = at('disbursement', 2); { const d = steps('disbursement'); out.align.client = [d ? (d[2] + d[3]) / 2 : null, item(LNDesk.grade('day3').items, /Sent to the client/)]; }   // the desk: 5 sent, 10 signed; the job: sent 20 + signed 20
      w.got.signed = true;
      out.disbSigned = steps('disbursement') && steps('disbursement').slice(2);
      // ⚙️ the autograder keeps it on the practice record, with its steps
      CSJobs.sync();
      const rec = by('settlement') && state.progress.practice[by('settlement').id];
      out.rec = rec ? { best: rec.best, job: rec.job, steps: (rec.steps || []).length, title: rec.title } : null;
      const any = mods[0], ar = state.progress.practice[any.id] || {};
      out.anyRec = { job: ar.job, steps: Array.isArray(ar.steps), best: ar.best, score: CSJobs.score(any) };
      return out;
    }, { id });

    // fresh: 0 everywhere, every step applies on this case
    for (const [sim, s, na] of r.fresh) { assert.equal(s, 0, `${id} ${sim}: a fresh desk scores 0`); assert.equal(na, 0, `${id} ${sim}: every step applies`); }
    // reading the release earns the release step only
    if (r.lv1AfterRelease) { assert.deepEqual(r.lv1AfterRelease, [0, 0], `${id}: Day 1 is read in CaseWorX: opening a release in the course's Case File earns nothing`); assert.deepEqual(r.lv1AfterDocs, [0, 0], `${id}: Day 1 is read in CaseWorX: opening the course's Case File earns nothing`); }
    if (r.settleAfterRelease != null) assert.equal(r.settleAfterRelease, 20, `${id}: the release round-trip starts at 20 with the release opened`);
    // a bounced request earns nothing for that provider, and costs the routing step
    if (r.lvAfterBounce) { assert.equal(r.lvAfterBounce[0], 0, `${id}: a bounced request is not a verified balance`); assert.ok(r.lvAfterBounce[2] < 1, `${id}: a bounce costs the routing step`); assert.equal(r.lvAfterVerified[0], 1, `${id}: every balance verified`); assert.equal(r.lvAfterCorrected[1], 1, `${id}: every out-of-date bill updated`); }
    if (r.plansAfterVerified) assert.equal(r.plansAfterVerified[0], 1, `${id}: every lien payoff confirmed`);
    if (r.lv1AfterMail) assert.deepEqual(r.lv1AfterMail, [1, 0.8], `${id}: every lien holder reached; the one e-mail that bounced costs routing points`);
    // each job step reads the same share as the Lien Desk's own grade line
    for (const [k, v0] of Object.entries(r.align)) { const v = v0.filter((n) => n != null); if (v.length < 2) continue; assert.ok(Math.max(...v) - Math.min(...v) < 0.01, `${id}: ${k} agrees with the Lien Desk's grader (${v.join(' / ')})`); }   // (the desk rounds points to 0.1)
    if (r.settle != null) assert.equal(r.settle, 100, `${id}: the release round-trip, done`);
    if (r.disbSigned) { assert.deepEqual(r.disbSigned, [1, 1], `${id}: sent and signed`); assert.equal(r.disbSent, 1); }
    if (r.rec) assert.deepEqual(r.rec, { best: 100, job: true, steps: 3, title: 'The Settlement Release Round-Trip' }, `${id}: on the practice record, with its steps`);
    assert.ok(r.anyRec.job && r.anyRec.steps && r.anyRec.best >= r.anyRec.score, `${id}: the autograder keeps each job on the practice record, with its steps`);
  }

  if (await p.evaluate(() => !!window.CSScore)) {
    // 🏅 the Scorecard explains a job by its steps
    const row = await p.evaluate(() => { const m = COURSE.days.flatMap((d) => d.modules).find((x) => x.sim === 'lv'); const d = COURSE.days.find((x) => x.modules.includes(m));
      state.progress.practice[m.id] = { best: 60, last: 60, runs: 1, job: true, title: 'Balance Verification (LV) Requests', steps: [{ t: 'A', w: 40, got: 40 }, { t: 'B', w: 40, got: 20 }, { t: 'C', w: 20, got: 0 }] };
      return CSScore.rowsOf(d, state.trainee, state.progress).find((x) => x.name === 'Balance Verification (LV) Requests'); });
    assert.match(row.sub, /Hands-on job/); assert.equal(row.score, 60);
    assert.deepEqual(row.great, ['Done: A.']); assert.deepEqual(row.wrong, ['Part done: B (20/40).', 'Not done yet: C.']);
    assert.ok(!JSON.stringify(row).includes('answered'), 'no Q&A wording for a job');

  }
  assert.deepEqual(errors, [], 'no page errors');
  await browser.close();
  console.log(`OK: the Practice Lab's job graders agree with the Lien Desk's grader on all ${cases.length} cases, and the Scorecard explains each job by its steps.`);
})().catch((e) => { console.error(e); process.exit(1); });
