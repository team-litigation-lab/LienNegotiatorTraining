/* 🧰 The Practice Lab as the job itself: every Practice Lab activity is a work order from the attorney, done hands-on in
   the Lien Desk (Case File / CMS, Email, Drafting Tool, Net Sheet) on the trainee's assigned case, and graded automatically
   from the work: the emails sent and answered, the drafts, the sheet's checks, the signatures. No questions and answers.
   The score lands in progress.practice[<module id>] (same record as before), so the Knowledge Check gate, the Scorecard and
   the Practice Lab statuses keep reading it. Jobs are keyed by the module's sim name, so every track with a Lien Desk
   can use them. */
(function(){
  const E = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const st = () => window.state || {};
  const course = () => (typeof COURSE !== "undefined" ? COURSE : window.COURSE) || {};
  const APP = { file: ["📁", "Case File (CMS)"], mail: ["✉️", "Email"], drafts: ["✍️", "Drafting Tool"], sheet: ["📊", "Net Sheet"] };
  // a share of the items done; with nothing to do on this case, the step doesn't apply (null) and drops out of the score
  const share = (list, f) => list.length ? list.reduce((a, x) => a + (f(x) ? 1 : 0), 0) / list.length : null;
  const verified = (x, p) => !!((x.w.got.verified || {})[p.id] || x.w.got.corrected[p.id]);
  const fileDocs = (x) => x.docs.filter((d) => d.group !== "Received by email");
  const out = (x) => (x.w.mail || []).filter((m) => m.dir === "out");
  const ck = (x, s) => { const k = x.w.checks[s]; return k && k.total ? k.passed / k.total : 0; };
  const name = (c) => `${c.client.first} ${c.client.last}`;
  const lienP = (x) => x.c.payees.filter((p) => p.lien);
  const provP = (x) => x.c.payees.filter((p) => !p.lien);

  // Each step: what to do, where (the desk tab), its weight, and got(x) → 0..1 from the trainee's own work.
  const JOBS = {
    "lv1-sim": { title: "Open the Settled File and Run the First Numbers", when: "Day 1",
      ask: (c) => `${name(c)}'s case has settled. Before anything goes out, open the file in the CMS, read the release and every bill, ledger, PIP log and lien letter, and give me the first Net Sheet: what's owed today and what ${c.client.first} would net before reductions.`,
      steps: [
        { go: "file", w: 20, t: "Open every Settlement Release Form in the Case File", got: (x) => share(x.c.settlements, (s) => x.w.viewed["release-" + s.type]) },
        { go: "file", w: 20, t: "Read every bill, ledger, PIP log and lien letter on file", got: (x) => share(fileDocs(x), (d) => x.w.viewed[d.id]) },
        { go: "sheet", w: 60, t: "Draft the initial Net Sheet: every balance squared with the PIP log, then Check it", got: (x) => ck(x, "initial") }
      ] },
    "lv": { title: "Balance Verification (LV) Requests", when: "Day 1",
      ask: (c) => `Verify every balance on ${name(c)}'s file. Email each provider and lienholder for a current balance or payoff (client's full name and date of loss in every email), and get an updated bill wherever ours is out of date.`,
      steps: [
        { go: "mail", w: 40, t: "Every provider and lienholder confirms a current balance or payoff (your request routed and answered)", got: (x) => share(x.c.payees, (p) => verified(x, p)) },
        { go: "mail", w: 40, t: "Get the updated bill or payoff wherever the file is out of date", got: (x) => share(x.outdated, (p) => x.w.got.corrected[p.id]) },
        { go: "mail", w: 20, t: "Every email routes the first time (subject line, client's full name and DOL, attachments)", got: (x) => { const n = out(x).length, r = (x.w.mail || []).filter((m) => m.dir === "in" && x.refusal.test(m.body || "")).length; return n ? Math.max(0, 1 - r / 5) : 0; } }
      ] },
    "plans": { title: "Health Plan and Lien Payoffs", when: "Day 2",
      ask: (c) => `Work the liens on ${name(c)}'s file: email each lienholder and health plan for its payoff, and put every lien and balance on the Net Sheet so I can see where we stand.`,
      steps: [
        { go: "mail", w: 40, t: "Each lienholder or health plan confirms its payoff (your request routed and answered)", got: (x) => share(lienP(x).length ? lienP(x) : provP(x), (p) => verified(x, p)) },
        { go: "sheet", w: 60, t: "Every lien and balance on the Net Sheet, and it ties out", got: (x) => ck(x, "initial") }
      ] },
    "hs5-sim": { title: "Draft and Send the Reduction Requests", when: "Day 2",
      ask: (c) => `Draft a Reduction Request for every bill we can reduce on ${name(c)}'s case (file name, client, DOL, PIP, balance and the amount you're asking for), then send each one to the provider's billing office.`,
      steps: [
        { go: "drafts", w: 60, t: "Draft each Reduction Request correctly in the Drafting Tool", got: (x) => x.reducible.length ? x.reducible.reduce((a, p) => a + (x.w.drafts.rr[p.id] && x.w.drafts.rr[p.id].file ? Math.max(0, 1 - x.rrIssues(p).length / 4) : 0), 0) / x.reducible.length : null },
        { go: "mail", w: 40, t: "Send each Reduction Request, attached, and billing accepts it (subject line, current balance)", got: (x) => share(x.reducible, (p) => !!x.w.got.answered[p.id]) }
      ] },
    "settlement": { title: "The Settlement Release Round-Trip", when: "Day 3",
      ask: (c) => `${name(c)}'s settlement needs its paperwork. Send me every Settlement Release Form, all attached, and get the fully executed release back before anything is disbursed.`,
      steps: [
        { go: "file", w: 20, t: "Open the Settlement Release Form(s) in the Case File", got: (x) => share(x.c.settlements, (s) => x.w.viewed["release-" + s.type]) },
        { go: "mail", w: 40, t: "Email the Settlement Release(s) to your trainer, all attached", got: (x) => x.w.got.releaseSent ? 1 : 0 },
        { go: "mail", w: 40, t: "Receive the fully executed release", got: (x) => x.w.got.exec ? 1 : 0 }
      ] },
    "negotiation": { title: "Negotiate the Reductions", when: "Day 4",
      ask: (c) => `Follow up on every Reduction Request for ${name(c)}: get each provider's answer (counter-offers included), then put the agreed amounts on the final Net Sheet.`,
      steps: [
        { go: "mail", w: 50, t: "Get an answer on every Reduction Request (reply to counter-offers)", got: (x) => share(x.reducible, (p) => x.w.got.approved[p.id] != null) },
        { go: "sheet", w: 50, t: "The agreed amounts on the final Net Sheet, and it ties out", got: (x) => ck(x, "final") }
      ] },
    "disbursement": { title: "Closing and Disbursement", when: "Day 5",
      ask: (c) => `Close ${name(c)}'s file: finalize the Net Sheet, draft the Closing Statement to match it, send it with the release form(s) to ${c.client.first}, and get it back signed. Nothing is disbursed until it is.`,
      steps: [
        { go: "sheet", w: 30, t: "Finalize the Net Sheet", got: (x) => ck(x, "final") },
        { go: "drafts", w: 30, t: "Draft the Closing Statement: it matches the Net Sheet", got: (x) => x.w.drafts.cs && x.w.drafts.cs.file ? Math.max(0, 1 - x.csIssues().length / 5) : 0 },
        { go: "mail", w: 20, t: "Send the Closing Statement and release form(s) to the client", got: (x) => x.w.got.clientSent || x.w.got.signed ? 1 : 0 },
        { go: "mail", w: 20, t: "Receive the client's signed Closing Statement", got: (x) => x.w.got.signed ? 1 : 0 }
      ] }
  };

  const jobOf = (m) => m && window.LNDesk && JOBS[m.sim] ? JOBS[m.sim] : null;
  const mods = () => (course().days || []).flatMap((d) => d.modules.filter((m) => m.kind === "practice" && JOBS[m.sim]));
  function result(m){
    const j = jobOf(m); if(!j) return null;
    let x; try{ x = window.LNDesk.job(); }catch(e){ return null; }
    const steps = j.steps.map((s) => { let v = 0; try{ v = s.got(x); }catch(e){} const na = v === null, g = na ? 1 : Math.max(0, Math.min(1, Number(v) || 0)); return Object.assign({}, s, { g, na, pts: na ? 0 : Math.round(s.w * g) }); });
    const live = steps.filter((s) => !s.na), tot = live.reduce((a, s) => a + s.w, 0);
    const score = tot ? Math.round(live.reduce((a, s) => a + s.w * s.g, 0) * 100 / tot) : 0;
    return { j, x, steps, score };
  }
  const stepsRec = (r) => r.steps.filter((s) => !s.na).map((s) => ({ t: s.t, w: s.w, got: Math.round(s.w * s.g * 10) / 10 }));
  // ⚙️ the autograder: each job's score, kept as the trainee's practice record (best and latest) whenever the work changes
  function sync(){
    const S = st(); if(!S.progress || S.isAdmin || !window.LNDesk) return;
    S.progress.practice = S.progress.practice || {};
    let changed = false;
    mods().forEach((m) => { const r = result(m); if(!r) return; const p = S.progress.practice[m.id];
      if(!p && r.score === 0) return;
      if(!p || p.last !== r.score || (p.best || 0) < r.score){ S.progress.practice[m.id] = Object.assign({}, p || {}, { best: Math.max((p && p.best) || 0, r.score), last: r.score, runs: (p && p.runs) || 1, at: new Date().toISOString(), sim: m.sim, job: true, title: r.j.title, steps: stepsRec(r) }); changed = true; }
      else if(!p.steps || JSON.stringify(p.steps) !== JSON.stringify(stepsRec(r))){ p.steps = stepsRec(r); p.title = r.j.title; changed = true; } });
    if(changed && typeof window.saveProgress === "function") window.saveProgress();
  }
  function open(id, go){ const S = st(); S.jobFrom = id; if(typeof window.goto === "function") window.goto("desk"); if(go) window.LNDesk.tab(go); }
  function back(){ const S = st(), id = S.jobFrom; S.jobFrom = null; if(id) window.goto("lab", id); else window.goto("practice"); }
  function submit(id){
    const m = (course().days || []).flatMap((d) => d.modules).find((x) => x.id === id), r = result(m), S = st(); if(!r) return;
    if(S.isAdmin){ window.toast("Trainees submit their own work."); return; }
    S.progress.practice = S.progress.practice || {};
    const p = S.progress.practice[id] || {};
    S.progress.practice[id] = { best: Math.max(p.best || 0, r.score), last: r.score, runs: (p.runs || 0) + 1, at: new Date().toISOString(), sim: m.sim, job: true, submitted: true, title: r.j.title, steps: stepsRec(r) };
    if(typeof window.saveProgress === "function") window.saveProgress();
    window.toast(r.score >= 80 ? `✅ Submitted to ${(window.LN_FIRM || {}).attorney || "your attorney"}: ${r.score}/100.` : `Submitted: ${r.score}/100. Passing is 80: finish the open steps and submit again.`);
    if(window.render) window.render();
  }
  function html(m){
    const r = result(m); if(!r) return "";
    const c = r.x.c, F = window.LN_FIRM || {}, S = st(), p = ((S.progress || {}).practice || {})[m.id];
    const next = r.steps.filter((s) => !s.na).findIndex((s) => s.g < 1);
    return `<div class="jb">
      <section class="jb-order"><div class="jb-mail">
        <div class="jb-mhead"><span class="jb-tag">📨 Work order</span><b>${E(r.j.title)}</b></div>
        <dl><dt>From</dt><dd>${E(F.attorney || "Your attorney")}${F.name ? ` · ${E(F.name)}` : ""}</dd><dt>To</dt><dd>${E(S.isAdmin ? "the trainee" : "You")} · ${E(course().role || "Specialist")}</dd><dt>Re</dt><dd>${E(name(c))} · Case ${E(c.caseNo)}</dd></dl>
        <p class="jb-ask">${E(r.j.ask(c))}</p>
        <p class="jb-tools"><button class="btn btn-ghost btn-sm" onclick="goto('caseprofile')">📁 Case Profile</button>${["file", "mail", "drafts", "sheet"].map((k) => `<button class="btn btn-ghost btn-sm" onclick="CSJobs.open('${m.id}','${k}')">${APP[k][0]} ${APP[k][1]} ↗</button>`).join("")}</p>
      </div></section>
      <section class="jb-steps"><h3>Your steps <small>graded automatically from your work</small></h3><ol>
        ${r.steps.filter((s) => !s.na).map((s, i) => `<li class="${s.g >= 1 ? "ok" : s.g > 0 ? "part" : ""}${i === next ? " next" : ""}"><span class="jb-ic">${s.g >= 1 ? "✓" : s.g > 0 ? "◐" : String(i + 1)}</span><span class="jb-t">${E(s.t)}<small>${APP[s.go][0]} ${APP[s.go][1]}</small></span><b>${s.pts}/${s.w}</b>${s.g < 1 ? `<button class="btn btn-sm ${i === next ? "btn-primary" : "btn-ghost"}" onclick="CSJobs.open('${m.id}','${s.go}')">Do it ↗</button>` : ""}</li>`).join("")}
      </ol></section>
      <aside class="jb-score"><div class="jb-ring ${r.score >= 80 ? "pass" : ""}" style="--p:${r.score}"><span>${r.score}<small>/100</small></span></div>
        <p>${r.score >= 80 ? "✓ Passing: submit it to your attorney." : "Passing is 80. It updates as you work."}</p>
        <button class="btn btn-primary" onclick="CSJobs.submit('${m.id}')">📤 Submit to ${E((F.attorney || "your attorney").split(",")[0])}</button>
        ${p ? `<p class="jb-best">Best ${p.best}/100${p.submitted ? ` · submitted ${p.runs}×` : ""}</p>` : ""}
        <p class="jb-note">This is your own case: the work you do here counts in the Lien Desk too.</p></aside>
    </div>`;
  }
  // the Skill Activity slide and the Practice Lab card: the steps at a glance
  function brief(m){ const r = result(m); return r ? { title: r.j.title, ask: r.j.ask(r.x.c), client: name(r.x.c), steps: r.steps.filter((s) => !s.na), score: r.score, apps: [...new Set(r.j.steps.map((s) => APP[s.go][0] + " " + APP[s.go][1]))] } : null; }
  // the bar on top of the Lien Desk while a job is open
  function bar(){ const S = st(), id = S.jobFrom; if(!id) return ""; const m = (course().days || []).flatMap((d) => d.modules).find((x) => x.id === id), r = result(m); if(!r) return "";
    return `<div class="jb-bar"><button class="back-link" onclick="CSJobs.back()">← Back to the work order</button><b>📨 ${E(r.j.title)}</b><span>${r.steps.filter((s) => s.g >= 1).length}/${r.steps.length} steps · ${r.score}/100</span></div>`; }

  const CSS = `
.jb{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1.2fr) 230px;gap:14px;align-items:start;font-family:'League Spartan','Plus Jakarta Sans',system-ui,sans-serif;}
@media (max-width:1100px){ .jb{grid-template-columns:1fr;} }
.jb section,.jb aside{background:#fff;border:1px solid #E2E8F0;border-radius:14px;box-shadow:0 10px 24px -18px rgba(26,34,56,.45);}
.jb-order{border-top:3px solid #E8B84B !important;}
.jb-mail{padding:14px 16px;}
.jb-mhead{display:flex;gap:10px;align-items:center;margin-bottom:8px;font-size:18px;color:#1A2238;}
.jb-tag{background:#1A2238;color:#fff;border-radius:9999px;padding:3px 10px;font-size:12px;font-weight:700;white-space:nowrap;}
.jb dl{display:grid;grid-template-columns:52px 1fr;gap:3px 10px;margin:0 0 10px;font-size:14px;color:#334155;}
.jb dt{color:#475569;font-weight:700;} .jb dd{margin:0;}
.jb-ask{background:#F8FAFC;border-left:4px solid #D97724;border-radius:8px;padding:10px 12px;margin:0 0 10px;font-size:16px;line-height:1.45;color:#1A2238;font-weight:500;}
.jb-tools{display:flex;flex-wrap:wrap;gap:6px;margin:0;}
.jb-steps{padding:14px 16px;} .jb-steps h3{margin:0 0 8px;color:#1A2238;font-size:18px;} .jb-steps h3 small{font-weight:500;color:#475569;font-size:13px;margin-left:6px;}
.jb-steps ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;}
.jb-steps li{display:grid;grid-template-columns:30px 1fr auto auto;gap:10px;align-items:center;border:1px solid #E2E8F0;border-radius:12px;padding:9px 10px;background:#fff;}
.jb-steps li.next{border-color:#D97724;box-shadow:0 0 0 2px rgba(217,119,36,.15);}
.jb-steps li.ok{background:#F0FDF4;border-color:#BBF7D0;}
.jb-ic{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#1A2238;color:#fff;font-weight:800;font-size:14px;}
.jb-steps li.ok .jb-ic{background:#15803D;} .jb-steps li.part .jb-ic{background:#B45309;}
.jb-t{font-size:15.5px;font-weight:600;color:#1A2238;line-height:1.3;} .jb-t small{display:block;font-weight:500;color:#475569;font-size:12.5px;margin-top:2px;}
.jb-steps li b{color:#1A2238;font-size:14px;}
.jb-score{padding:16px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;}
.jb-ring{--p:0;width:128px;height:128px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#B45309 calc(var(--p)*1%), #E2E8F0 0);}
.jb-ring.pass{background:conic-gradient(#15803D calc(var(--p)*1%), #E2E8F0 0);}
.jb-ring span{width:100px;height:100px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:32px;font-weight:800;color:#1A2238;line-height:1;} .jb-ring small{font-size:13px;color:#475569;display:block;}
.jb-score p{margin:0;font-size:13.5px;color:#334155;} .jb-best{font-weight:700;} .jb-note{color:#475569 !important;font-size:12.5px !important;}
.jb-bar{display:flex;gap:12px;align-items:center;flex-wrap:wrap;background:#1A2238;color:#fff;border-radius:12px;padding:8px 14px;margin:0 0 10px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;}
.jb-bar .back-link{color:#fff;background:transparent;border:1px solid rgba(255,255,255,.4);border-radius:9999px;padding:4px 12px;cursor:pointer;font:inherit;font-weight:700;}
.jb-bar b{color:#E8B84B;} .jb-bar span{margin-left:auto;font-weight:700;}
.sa-steps{margin:6px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;}
.sa-steps li{display:flex;gap:8px;align-items:flex-start;font-size:15px;} .sa-steps li i{font-style:normal;font-weight:800;color:#15803D;min-width:18px;}
`;
  if(typeof document !== "undefined" && document.head){ const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }
  window.CSJobs = { JOBS, has: (m) => !!jobOf(m), result, score: (m) => { const r = result(m); return r ? r.score : 0; }, sync, html, brief, bar, open, back, submit };
})();
