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
  const APP = { file: ["📁", "Case File"], mail: ["✉️", "Email"], drafts: ["✉️", "Email › ✍️ Drafts"], sheet: ["📊", "Net Sheet"] };
  // a share of the items done; with nothing to do on this case, the step doesn't apply (null) and drops out of the score
  const share = (list, f) => list.length ? list.reduce((a, x) => a + (f(x) ? 1 : 0), 0) / list.length : null;
  const verified = (x, p) => !!((x.w.got.verified || {})[p.id] || x.w.got.corrected[p.id]);
  const fileDocs = (x) => x.docs.filter((d) => d.group !== "Received by email");
  const out = (x) => (x.w.mail || []).filter((m) => m.dir === "out");
  const ck = (x, s) => { const k = x.w.checks[s]; return k && k.total ? k.passed / k.total : 0; };
  const name = (c) => `${c.client.first} ${c.client.last}`;
  const lienP = (x) => x.c.payees.filter((p) => p.lien);
  const provP = (x) => x.c.payees.filter((p) => !p.lien);

  // 🗂 CaseWorX (the firm's CMS): the same client has a file in the CaseWorX Training Library (c.caseworx, MC-61 …).
  // Each activity ends by updating that file. CaseWorX runs on its own site, so this part is the trainer's to check, not auto-graded.
  const CW = "https://lshcasemanagementtraining-trainingcrm.pages.dev/";
  const cwUrl = (c) => c && c.caseworx ? `${CW}?mock=${encodeURIComponent(c.caseworx)}&program=ln&from=ln` : "";
  // a job with cwSearch: the client's file is already in CaseWorX, so the trainee searches for it there (no direct link),
  // reads it there, and the course's own Case Profile and Case File stay out of the tools
  const cwHome = `${CW}?program=ln&from=ln`;
  const cwFor = (j, c) => (j.cwSearch ? (c && c.caseworx ? cwHome : "") : cwUrl(c));
  const CMS = {
    "lv1-sim": ["Add a Case Note listing who you contacted for lien verification today, and how (e-mail or call)."],
    lv: ["In 🗂 CaseWorX, open the Liens tab and update each lien's amount to the confirmed balance, with its status (Confirmed or Final lien received).", "Add a Case Note with each confirmed balance and the date it was confirmed."],
    plans: ["In 🗂 CaseWorX, update each plan's lien on the Liens tab: the payoff amount, the plan type, and its status (Confirmed or Final lien received).", "Add a Case Note with each payoff figure and who confirmed it."],
    "hs5-sim": ["In 🗂 CaseWorX, set each lien or bill you asked to reduce to Reduction requested on the Liens tab.", "Save each Reduction Request in the Doc Hub, and add a Case Note with the date each one was sent."],
    settlement: ["In 🗂 CaseWorX, file each fully executed Settlement Release in the Doc Hub.", "Add a Case Note that the releases are executed, and update the Settlement tab with each settlement amount."],
    negotiation: ["In 🗂 CaseWorX, set each lien or bill to Negotiated (or Waived) on the Liens tab, with the final agreed amount.", "Add a Case Note with each provider's answer and the agreed figure."],
    disbursement: ["In 🗂 CaseWorX, check the Settlement tab against your final Net Sheet: the gross, the fee, the costs, each payoff and the client's net.", "File the Closing Statement in the Doc Hub, and add a Case Note that it was sent to the client for signature."]
  };
  // Each step: what to do, where (the desk tab), its weight, and got(x) → 0..1 from the trainee's own work.
  const JOBS = {
    "lv1-sim": { title: "Lien Verification Email Sim: Identify and E-mail the Lien Holders", when: "Day 1", cwSearch: true,
      ask: (c) => `${name(c)}'s case has settled. Get to know the file, find everyone who holds a lien or is owed a balance on it, and reach out to each of them.`,
      // Day 1: the file is already in CaseWorX. The trainee searches for it there, reads it, and verifies each lien by e-mail (or a call)
      todo: [(c) => `In 🗂 CaseWorX, search for your assigned file: ${name(c)}${c.caseworx ? ` (file ${c.caseworx})` : ""}, and open it. It is already set up: there is nothing to upload.`, "Get to know the case: the client, the date of loss and how it settled.", "In the Doc Hub, read every document on file: the settlement releases, the itemized bills, the ledgers, the PIP log and each lien letter. Check the Liens tab.", "From those documents, list every provider and every lien holder on the file: who billed, who sent a lien letter, who paid (PIP, the health plan, Medicare or Medicaid).", "Verify each one. In ✉️ Email, press ✉️ New email and write to each one (or call them). Subject: Client's name - Lien holder - Request for Lien Verification. Put the client's full name and date of loss in every e-mail.", "Read each reply. If one comes back unable to locate the account, add what was missing and send it again."],
      output: "Every provider and lien holder on the file found in CaseWorX and contacted to verify what is owed.",
      steps: [
        { go: "mail", w: 70, t: "Identify every lien holder and provider, and e-mail each one (the client's full name and DOL in every e-mail)", got: (x) => share(x.c.payees, (p) => verified(x, p) || (out(x).some((m) => m.to === p.email) && !(x.w.mail || []).some((m) => m.dir === "in" && m.fromEmail === p.email && x.refusal.test(m.body || "")))) },
        { go: "mail", w: 30, t: "Every e-mail routes the first time (subject line, client's full name and DOL)", got: (x) => { const n = out(x).length, r = (x.w.mail || []).filter((m) => m.dir === "in" && x.refusal.test(m.body || "")).length; return n ? Math.max(0, 1 - r / 5) : 0; } }
      ] },
    "lv": { title: "Balance Verification (LV) Requests", when: "Day 1",
      ask: (c) => `Before we can close ${name(c)}'s file I need to know exactly what is owed. Verify every balance on the file.`,
      todo: ["In the 📁 Case File, check each bill's date and balance against the PIP log, and note which ones are out of date.", "In ✉️ Email, press ✉️ New email to each provider and lien holder asking for the current balance or payoff. Use the LV Guide's subject line, and the client's full name and date of loss.", "Where the bill on file is out of date, ask for an updated itemized bill or payoff.", "Read every reply: an answered request confirms the balance. Re-send anything that bounced, with what was missing.", "Keep each confirmed balance for the Net Sheet."],
      output: "A confirmed current balance or payoff for every provider and lien holder, and an updated bill wherever the file was out of date.",
      steps: [
        { go: "mail", w: 40, t: "Every provider and lienholder confirms a current balance or payoff (your request routed and answered)", got: (x) => share(x.c.payees, (p) => verified(x, p)) },
        { go: "mail", w: 40, t: "Get the updated bill or payoff wherever the file is out of date", got: (x) => share(x.outdated, (p) => x.w.got.corrected[p.id]) },
        { go: "mail", w: 20, t: "Every email routes the first time (subject line, client's full name and DOL, attachments)", got: (x) => { const n = out(x).length, r = (x.w.mail || []).filter((m) => m.dir === "in" && x.refusal.test(m.body || "")).length; return n ? Math.max(0, 1 - r / 5) : 0; } }
      ] },
    "plans": { title: "Health Plan and Lien Payoffs", when: "Day 2",
      ask: (c) => `Work the liens on ${name(c)}'s file and show me where we stand.`,
      todo: ["In the 📁 Case File, open each lien letter and health plan notice, and note the plan type (ERISA, Medicare, Medicaid, private).", "In ✉️ Email, write to each lien holder or plan for its final payoff: the client's full name, the date of loss and the member or claim number.", "Read every reply and note the payoff figure.", "Open the 📊 Net Sheet: enter the settlement, the attorney's fee, the costs, and every lien and balance.", "Press ✓ Check initial sheet and fix anything it flags until the sheet ties out."],
      output: "A payoff confirmed by each lien holder or plan, and an initial Net Sheet that ties out.",
      steps: [
        { go: "mail", w: 40, t: "Each lienholder or health plan confirms its payoff (your request routed and answered)", got: (x) => share(lienP(x).length ? lienP(x) : provP(x), (p) => verified(x, p)) },
        { go: "sheet", w: 60, t: "Every lien and balance on the Net Sheet, and it ties out", got: (x) => ck(x, "initial") }
      ] },
    "hs5-sim": { title: "Draft and Send the Reduction Requests", when: "Day 2",
      ask: (c) => `Let's bring ${name(c)}'s bills down. Ask for a reduction wherever we can.`,
      todo: ["From the 📁 Case File and the 📊 Net Sheet, pick the bills you can reduce: provider balances still owed.", "Open the ✍️ Drafting Tool and draft a Reduction Request for each one. File name: MED - Provider's name - Reduction Request (your first name). Fill in the client, the date of loss, what PIP paid, the current balance and the amount you are asking for.", "💾 Save each draft.", "In ✉️ Email, send each one to the provider's billing office. Subject: Billing Reduction Request | LAST NAME, FIRST NAME. Attach the Reduction Request.", "Read each reply: billing must accept the request. If it comes back, fix what was missing and send it again."],
      output: "A correct Reduction Request for every bill you can reduce, sent and accepted by billing.",
      steps: [
        { go: "drafts", w: 60, t: "Draft each Reduction Request correctly in the Drafting Tool", got: (x) => x.reducible.length ? x.reducible.reduce((a, p) => a + (x.w.drafts.rr[p.id] && x.w.drafts.rr[p.id].file ? Math.max(0, 1 - x.rrIssues(p).length / 4) : 0), 0) / x.reducible.length : null },
        { go: "mail", w: 40, t: "Send each Reduction Request, attached, and billing accepts it (subject line, current balance)", got: (x) => share(x.reducible, (p) => !!x.w.got.answered[p.id]) }
      ] },
    "settlement": { title: "The Settlement Release Round-Trip", when: "Day 3",
      ask: (c) => `${name(c)}'s settlement needs its paperwork. Take care of the release.`,
      todo: ["In the 📁 Case File, open each Settlement Release Form (BI, UM).", "In ✉️ Email, press ✉️ New email to your trainer with every release attached, each named by its type (Client's Name - Settlement Release Form BI / UM).", "Watch for the reply: the fully executed release comes back attached. Open it and keep it on file."],
      output: "The fully executed release(s) on file before anything is disbursed.",
      steps: [
        { go: "file", w: 20, t: "Open the Settlement Release Form(s) in the Case File", got: (x) => share(x.c.settlements, (s) => x.w.viewed["release-" + s.type]) },
        { go: "mail", w: 40, t: "Email the Settlement Release(s) to your trainer, all attached", got: (x) => x.w.got.releaseSent ? 1 : 0 },
        { go: "mail", w: 40, t: "Receive the fully executed release", got: (x) => x.w.got.exec ? 1 : 0 }
      ] },
    "negotiation": { title: "Negotiate the Reductions", when: "Day 4",
      ask: (c) => `Follow up on ${name(c)}'s reduction requests and bring the numbers up to date.`,
      todo: ["In ✉️ Email, open each provider's answer to your Reduction Request.", "Approved: note the agreed amount. Counter-offer: reply to accept it or counter, with your reason. Rejected: reply asking for their best figure.", "Follow up until every request has an answer.", "In the 📊 Net Sheet, enter each agreed amount, then press ✓ Check final sheet until it ties out."],
      output: "An answer on every Reduction Request, and a final Net Sheet with the agreed amounts.",
      steps: [
        { go: "mail", w: 50, t: "Get an answer on every Reduction Request (reply to counter-offers)", got: (x) => share(x.reducible, (p) => x.w.got.approved[p.id] != null) },
        { go: "sheet", w: 50, t: "The agreed amounts on the final Net Sheet, and it ties out", got: (x) => ck(x, "final") }
      ] },
    "disbursement": { title: "Closing and Disbursement", when: "Day 5",
      ask: (c) => `Close ${name(c)}'s file so we can disburse.`,
      todo: ["In the 📊 Net Sheet, finalize every figure (the corrected bills, the payoffs, the agreed reductions) and press ✓ Check final sheet.", "Open the ✍️ Drafting Tool and build the Closing Statement from the final Net Sheet: it must match to the cent. File name: Client's Name - Closing Statement (your name).", "In ✉️ Email, send it to the client. Subject: LAST NAME, FIRST NAME - Closing Statement and Settlement Release Form/s. Attach the Closing Statement and the release form(s).", "Wait for the client's signed Closing Statement to come back, and keep it on file."],
      output: "A final Net Sheet, a Closing Statement that matches it, sent to the client and signed back.",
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
    return { j, x, steps, score, key: m.sim };
  }
  const stepsRec = (r) => r.steps.filter((s) => !s.na).map((s) => ({ t: s.t, w: s.w, got: Math.round(s.w * s.g * 10) / 10 }));
  // ⚙️ the autograder: each job's score, kept as the trainee's practice record (best and latest) whenever the work changes
  function sync(){
    const S = st(); if(!S.progress || S.isAdmin || !window.LNDesk) return;
    S.progress.practice = S.progress.practice || {};
    let changed = false;
    mods().forEach((m) => { const r0 = result(m); if(!r0) return; const p = S.progress.practice[m.id];
      // once the AI has reviewed the writing, the grade is 80% the work (live) and 20% that writing score
      const ai = p && p.review && p.review.ai && Number.isFinite(p.review.ai.score) ? p.review.ai.score : null;
      const r = ai == null ? r0 : Object.assign({}, r0, { score: Math.round(r0.score * (1 - AI_W) + ai * AI_W) });
      if(!p && r.score === 0) return;
      if(!p || p.last !== r.score || (p.best || 0) < r.score){ S.progress.practice[m.id] = Object.assign({}, p || {}, { best: Math.max((p && p.best) || 0, r.score), last: r.score, runs: (p && p.runs) || 1, at: new Date().toISOString(), sim: m.sim, job: true, title: r.j.title, steps: stepsRec(r) }); changed = true; }
      else if(!p.steps || JSON.stringify(p.steps) !== JSON.stringify(stepsRec(r))){ p.steps = stepsRec(r); p.title = r.j.title; changed = true; } });
    if(changed && typeof window.saveProgress === "function") window.saveProgress();
  }
  // 🪟 a tool opens in its own window beside the worksheet (the right part of the screen), so the trainee works side by side;
  // if the browser blocks pop-ups, it opens in this window as before
  function popup(url, name){
    const sw = (window.screen && screen.availWidth) || 1440, sh = (window.screen && screen.availHeight) || 900, w = Math.max(720, Math.round(sw * 0.56));
    const win = window.open(url, name, `popup=yes,width=${w},height=${sh},left=${Math.max(0, sw - w)},top=0,resizable=yes,scrollbars=yes`);
    if(win){ try{ win.focus(); }catch(e){} return true; } return false;
  }
  function open(id, go){
    const q = go === "profile" ? `?pop=caseprofile&job=${encodeURIComponent(id)}` : `?pop=desk&tab=${encodeURIComponent(go || "")}&job=${encodeURIComponent(id)}`;
    if(popup("/" + q, "ln-tool-" + (go || "desk"))) return;
    const S = st(); S.jobFrom = id;
    if(go === "profile"){ window.goto("caseprofile"); return; }
    if(typeof window.goto === "function") window.goto("desk"); if(go) window.LNDesk.tab(go);
  }
  function openCw(url){ if(!popup(url, "ln-tool-caseworx")) window.open(url, "_blank", "noopener"); }
  function back(){ const S = st(), id = S.jobFrom; S.jobFrom = null; if(id) window.goto("lab", id); else window.goto("practice"); }
  function submit(id){
    const m = (course().days || []).flatMap((d) => d.modules).find((x) => x.id === id), r = result(m), S = st(); if(!r) return;
    if(S.isAdmin){ window.toast("Trainees submit their own work."); return; }
    S.progress.practice = S.progress.practice || {};
    const p = S.progress.practice[id] || {};
    S.progress.practice[id] = { best: Math.max(p.best || 0, r.score), last: r.score, runs: (p.runs || 0) + 1, at: new Date().toISOString(), sim: m.sim, job: true, submitted: true, title: r.j.title, steps: stepsRec(r), review: { score: r.score, steps: stepsRec(r), at: new Date().toISOString() } };
    if(typeof window.saveProgress === "function") window.saveProgress();
    aiReview(m, r, p.best || 0);
    window.toast(r.score >= 80 ? `✅ Submitted to ${(window.LN_FIRM || {}).attorney || "your attorney"}: ${r.score}/100.` : `Submitted: ${r.score}/100. Passing is 80: read the review, finish the job and submit again.`);
    if(window.render) window.render();
  }
  // ✍️ the AI writing review: the trainee's e-mails for this job, read against a rubric by the Portal's shared AI gateway
  // (worker.js /api/ai-review). The grade becomes 80% the work (the rules above) and 20% the writing. Without AI (not
  // switched on, busy or offline) the job keeps its rule-based grade and says so.
  const AI_W = 0.2;
  function pieces(r){
    const out = (r.x.w.mail || []).filter((x) => x.dir === "out").slice(-6);
    return out.map((x, i) => ({ label: `E-mail ${i + 1} · to ${x.to || "?"} · ${x.subject || "(no subject)"}`,
      text: `To: ${x.to || ""}\nSubject: ${x.subject || ""}\n${(x.att || []).length ? "Attached: " + x.att.map((a) => a.name).join(", ") + "\n" : ""}\n${x.body || ""}` }));
  }
  async function aiReview(m, r, prevBest){
    const S = st(), id = m.id, ps = pieces(r), rec = () => (S.progress.practice || {})[id];
    if(!ps.length || typeof window.api !== "function") return;
    const c = r.x.c;
    rec().review.ai = { pending: true }; if(window.render) window.render();
    let ai = null, err = "";
    try{ ai = await window.api("/api/ai-review", { sim: m.sim, title: r.j.title, ask: r.j.ask(c), pieces: ps,
      facts: `Client ${name(c)}, date of loss ${c.dol}, case ${c.caseNo}. Lien holders and providers: ${c.payees.map((p) => p.name).join("; ")}.` }); }
    catch(e){ err = /not switched on/i.test(e.message) ? "off" : (e.message || "unavailable"); }
    const p = rec(); if(!p || !p.review) return;
    if(ai && Number.isFinite(ai.score)){
      const total = Math.round(r.score * (1 - AI_W) + ai.score * AI_W);
      p.review.ai = { score: ai.score, summary: ai.summary || "", items: ai.items || [], at: new Date().toISOString() };
      p.review.work = r.score; p.review.score = total; p.last = total; p.best = Math.max(prevBest, total);
    } else p.review.ai = { error: err || "unavailable" };
    if(typeof window.saveProgress === "function") window.saveProgress();
    if(window.render) window.render();
  }
  function aiHtml(rv){
    const a = rv && rv.ai; if(!a) return "";
    if(a.pending) return `<section class="jb-ai"><h3>✍️ Writing review <small>AI</small></h3><p class="jb-ai-n">Reading your e-mails…</p></section>`;
    if(a.error) return a.error === "off" ? "" : `<section class="jb-ai"><h3>✍️ Writing review <small>AI</small></h3><p class="jb-ai-n">The AI review couldn't run this time (${E(a.error)}). Your grade is the work alone; submit again to retry.</p></section>`;
    return `<section class="jb-ai"><h3>✍️ Writing review <small>AI · ${a.score}/100 · counts ${Math.round(AI_W * 100)}% of the grade</small></h3>
      ${a.summary ? `<p class="jb-ai-s">${E(a.summary)}</p>` : ""}
      <ol>${(a.items || []).map((x) => `<li><b>${E(x.label)}</b> <span class="mono">${x.score}/100</span>${x.good ? `<br>✓ ${E(x.good)}` : ""}${x.fix ? `<br>✎ ${E(x.fix)}` : ""}</li>`).join("")}</ol>
      ${rv.work != null ? `<p class="jb-ai-n">Your grade: the work ${rv.work}/100 (80%) + the writing ${a.score}/100 (20%) = <b>${rv.score}/100</b>.</p>` : ""}</section>`;
  }
  function html(m){
    const r = result(m); if(!r) return "";
    const c = r.x.c, F = window.LN_FIRM || {}, S = st(), p = ((S.progress || {}).practice || {})[m.id];
    const rv = p && p.submitted ? (p.review || { score: p.last, steps: p.steps || [] }) : null;
    return `<div class="jb">
      <section class="jb-order"><div class="jb-mail">
        <div class="jb-mhead"><span class="jb-tag">📨 Work order</span><b>${E(r.j.title)}</b></div>
        <dl><dt>From</dt><dd>${E(F.attorney || "Your attorney")}${F.name ? ` · ${E(F.name)}` : ""}</dd><dt>To</dt><dd>${E(S.isAdmin ? "the trainee" : "You")} · ${E(course().role || "Specialist")}</dd><dt>Re</dt><dd>${E(name(c))} · Case ${E(c.caseNo)}</dd></dl>
        <div class="jb-yc">📂 Your Case</div><p class="jb-ask">${E(r.j.ask(c))}</p>
        <p class="jb-tools">${tools(m, r)}</p>
        <p class="jb-graded">🪟 Each tool opens in its own window beside this work order, so you can work side by side.</p>
      </div></section>
      <div class="jb-mid"><section class="jb-todo"><h3>✅ What to do</h3><ol>${(r.j.todo || r.steps.filter((t) => !t.na).map((t) => t.t)).map((t) => `<li>${E(typeof t === "function" ? t(c) : t)}</li>`).join("")}</ol>
        <p class="jb-where"><b>🧰 Where:</b> ${(r.j.cwSearch ? ["🗂 CaseWorX"] : []).concat([...new Set(r.j.steps.map((t) => t.go === "drafts" ? "mail" : t.go))].map((k) => `${APP[k][0]} ${APP[k][1]}`)).join(" · ")}</p>
        ${CMS[r.key] && cwUrl(c) ? `<div class="jb-cms"><h4>🗂 Then, in CaseWorX <small>file ${E(c.caseworx)}</small></h4><ol>${CMS[r.key].map((t) => `<li>${E(t)}</li>`).join("")}</ol></div>` : ""}
        ${r.j.output ? `<p class="jb-out"><b>🎯 Hand in:</b> ${E(r.j.output)}</p>` : ""}
        <p class="jb-graded">Graded automatically from your work when you submit; the review appears here.</p></section>
      ${rv ? `<section class="jb-steps"><h3>${E((F.attorney || "Your attorney").split(",")[0])}'s review <small>of your last submission</small></h3><ol>
        ${rv.steps.map((t) => { const g = t.w ? t.got / t.w : 0; return `<li class="${g >= 1 ? "ok" : g > 0 ? "part" : ""}"><span class="jb-ic">${g >= 1 ? "✓" : g > 0 ? "◐" : "✗"}</span><span class="jb-t">${E(t.t)}</span><b>${t.got}/${t.w}</b></li>`; }).join("")}
      </ol></section>${aiHtml(rv)}` : ""}</div>
      <aside class="jb-score">${rv ? `<div class="jb-ring ${rv.score >= 80 ? "pass" : ""}" style="--p:${rv.score}"><span>${rv.score}<small>/100</small></span></div>
        <p>${rv.score >= 80 ? "✓ Passing." : "Passing is 80: finish the job and submit again."}</p>` : `<div class="jb-ring" style="--p:0"><span>–<small>/100</small></span></div><p>Not submitted yet. Passing is 80.</p>`}
        <button class="btn ${rv ? "btn-ghost" : "btn-primary"}" onclick="CSJobs.submit('${m.id}')">📤 ${rv ? "Submit again" : `Submit to ${E((F.attorney || "your attorney").split(",")[0])}`}</button>${rv && window.continueDay ? ` <button class="btn btn-primary" onclick="continueDay('${m.id}')">Continue Day ${window.dayOfModule(m.id) || ""} →</button>` : ""}
        ${p && p.submitted ? `<p class="jb-best">Best ${p.best}/100 · submitted ${p.runs}×</p>` : ""}
        <p class="jb-note">This is your own case: the work you do here counts in the Lien Desk too.</p></aside>
    </div>`;
  }
  // 🧰 the work order's tools: each pops up in its own window beside the worksheet. ✍️ Drafts are inside ✉️ Email, so
  // there is one Email button (it opens on Drafts when the job writes letters but sends no e-mail itself). A cwSearch job
  // starts in CaseWorX (its button comes first) and leaves out the course's own Case Profile and Case File.
  function tools(m, r){
    const c = r.x.c, uses = (k) => r.j.steps.some((t) => t.go === k);
    const keys = [r.j.cwSearch ? "" : "file", uses("mail") ? "mail" : uses("drafts") ? "drafts" : "", "sheet"].filter((k) => k && (k === "drafts" || uses(k)));
    const cw = cwFor(r.j, c), cwB = cw ? `<button type="button" class="btn ${r.j.cwSearch ? "btn-primary" : "btn-ghost"} btn-sm" onclick="CSJobs.openCw('${cw}')">🗂 CaseWorX${r.j.cwSearch ? ": search the client" : ""} ↗</button>` : "";
    return (r.j.cwSearch ? cwB : `<button type="button" class="btn btn-ghost btn-sm" onclick="CSJobs.open('${m.id}','profile')">📁 Case Profile ↗</button>`)
      + keys.map((k) => `<button type="button" class="btn btn-ghost btn-sm" onclick="CSJobs.open('${m.id}','${k}')">${k === "drafts" ? "✉️ Email" : `${APP[k][0]} ${APP[k][1]}`} ↗</button>`).join("")
      + (r.j.cwSearch ? "" : cwB);
  }
  // the Skill Activity slide and the Practice Lab card: the steps at a glance
  function brief(m){ const r = result(m); return r ? { title: r.j.title, ask: r.j.ask(r.x.c), client: name(r.x.c), steps: r.steps.filter((s) => !s.na), score: r.score, apps: [...new Set((r.j.cwSearch ? ["🗂 CaseWorX"] : []).concat(r.j.steps.map((s) => s.go === "drafts" ? "✉️ Email" : APP[s.go][0] + " " + APP[s.go][1])))] } : null; }
  // the bar on top of the Lien Desk while a job is open
  function bar(){ const S = st(), id = S.jobFrom; if(!id) return ""; const m = (course().days || []).flatMap((d) => d.modules).find((x) => x.id === id), r = result(m); if(!r) return "";
    return `<div class="jb-bar"><button class="back-link" onclick="CSJobs.back()">← Back to the work order</button><b>📨 ${E(r.j.title)}</b><span>Submit it from the work order when you're done</span></div>`; }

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
.jb-steps ul.jb-how{margin:4px 0 0;padding-left:22px;display:grid;gap:10px;font-size:15.5px;line-height:1.45;color:#1e293b;list-style:disc;}
.jb-steps .jb-how li{display:list-item;border:0;border-radius:0;padding:0;background:none;}
.jb-score{padding:16px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center;}
.jb-ring{--p:0;width:128px;height:128px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#B45309 calc(var(--p)*1%), #E2E8F0 0);}
.jb-ring.pass{background:conic-gradient(#15803D calc(var(--p)*1%), #E2E8F0 0);}
.jb-ring span{width:100px;height:100px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:32px;font-weight:800;color:#1A2238;line-height:1;} .jb-ring small{font-size:13px;color:#475569;display:block;}
.jb-score p{margin:0;font-size:13.5px;color:#334155;} .jb-best{font-weight:700;} .jb-note{color:#475569 !important;font-size:12.5px !important;}
.jb-bar{display:flex;gap:12px;align-items:center;flex-wrap:wrap;background:#1A2238;color:#fff;border-radius:12px;padding:8px 14px;margin:0 0 10px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;}
.jb-bar .back-link{color:#fff;background:transparent;border:1px solid rgba(255,255,255,.4);border-radius:9999px;padding:4px 12px;cursor:pointer;font:inherit;font-weight:700;}
.jb-bar b{color:#E8B84B;} .jb-bar span{margin-left:auto;font-weight:700;}
/* 💻 readable on a laptop: bigger, bolder type */
.jb{grid-template-columns:minmax(0,1.2fr) minmax(0,1.2fr) 260px;gap:16px;}
.jb-mail{padding:18px 20px;} .jb-mhead{font-size:22px;font-weight:800;} .jb-tag{font-size:14px;padding:4px 12px;}
.jb dl{grid-template-columns:64px 1fr;font-size:17px;font-weight:700;gap:5px 12px;} .jb dt{font-weight:800;}
.jb-ask{font-size:20px;font-weight:700;line-height:1.5;padding:14px 16px;}
.jb-tools .btn{font-size:15.5px !important;font-weight:700 !important;padding:8px 14px !important;}
.jb-steps{padding:18px 20px;} .jb-steps h3{font-size:23px;font-weight:800;} .jb-steps h3 small{font-size:15px;font-weight:600;}
.jb-t{font-size:18px;font-weight:700;} .jb-steps li b{font-size:17px;} .jb-ic{width:32px;height:32px;font-size:16px;}
.jb-steps ul.jb-how{font-size:19px;font-weight:700;line-height:1.5;gap:14px;}
.jb-score{padding:20px;gap:10px;} .jb-ring{width:150px;height:150px;} .jb-ring span{width:118px;height:118px;font-size:40px;} .jb-ring small{font-size:15px;}
.jb-score p{font-size:16.5px;font-weight:700;} .jb-note{font-size:14.5px !important;} .jb-score .btn{font-size:17px !important;font-weight:800 !important;}
.jb-bar{font-size:16.5px;padding:10px 16px;}
.jb-mid{display:flex;flex-direction:column;gap:14px;min-width:0;}
.jb-todo{padding:18px 20px;} .jb-todo h3{margin:0 0 10px;color:#1A2238;font-size:23px;font-weight:800;}
.jb-todo ol{margin:0;padding-left:26px;display:grid;gap:10px;font-size:18px;font-weight:700;line-height:1.45;color:#1e293b;}
.jb-todo ol li::marker{color:#B45309;font-weight:800;}
.jb-where,.jb-out{margin:12px 0 0;font-size:16.5px;font-weight:700;color:#1e293b;line-height:1.45;} .jb-where b,.jb-out b{color:#1A2238;}
.jb-cms{margin-top:14px;padding:12px 16px;border:1px solid #c7d2fe;background:#eef2ff;border-radius:10px;} .jb-cms h4{margin:0 0 8px;color:#1e3a8a;font-size:18px;font-weight:800;} .jb-cms h4 small{font-weight:600;color:#475569;margin-left:6px;} .jb-cms ol{margin:0;padding-left:22px;font-size:16px;line-height:1.45;}
.jb-graded{margin:10px 0 0;font-size:14.5px;font-weight:600;color:#475569;}
.jb-yc{font-size:15px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#A4501A;margin:0 0 6px;}
/* ✍️ the AI writing review, under the attorney's review */
.jb-ai{border:1px solid #DDD6FE !important;background:#FAF5FF !important;padding:14px 18px;}
.jb-ai h3{margin:0 0 6px;font-size:20px;font-weight:800;color:#4C1D95;} .jb-ai h3 small{font-size:14px;font-weight:700;color:#6D28D9;margin-left:6px;}
.jb-ai-s{margin:0 0 8px;font-size:16.5px;font-weight:700;line-height:1.45;color:#1E293B;}
.jb-ai ol{margin:0;padding-left:22px;display:flex;flex-direction:column;gap:8px;} .jb-ai li{font-size:16px;font-weight:600;line-height:1.45;color:#1E293B;}
.jb-ai-n{margin:8px 0 0;font-size:15px;font-weight:700;line-height:1.4;color:#475569;}
.sa-steps{margin:6px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;}
.sa-steps li{display:flex;gap:8px;align-items:flex-start;font-size:15px;} .sa-steps li i{font-style:normal;font-weight:800;color:#15803D;min-width:18px;}
`;
  if(typeof document !== "undefined" && document.head){ const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); }
  window.CSJobs = { JOBS, CMS, cwUrl, has: (m) => !!jobOf(m), result, score: (m) => { const r = result(m); return r ? r.score : 0; }, sync, html, brief, bar, open, openCw, back, submit };
})();
