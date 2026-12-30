/* 🎯 Plays a Practice Lab session inside a day's steps (module kind "practice", sim: <id> in window.CS_PRACTICE): the engine of
   Lien Verification's js/cs-practice.js, whose header describes the step kinds. Here only the staff edition has such modules
   (js/lsh-staff-lab.js). Each run is saved as progress:<id>.practice[<module id>] = { best, last, runs, at }. */
window.CS_PRACTICE = window.CS_PRACTICE || {};
(function(){
  /* 🎯 The simulation workspace: the trainee works the file at their desk, as the Settlement and Liens Specialist.
     Left, 📂 the case file (the scenario's documents, as they arrived); right, the work in front of them: the call, the
     email or the document (who + line), the decision, the figure to work out (the math can be typed: 4200+850+6150),
     the entry to write, or the steps to order. ✍️ A Knowledge Check is one question at a time, centered.
     One screen: on a laptop or larger the step never scrolls; its type steps down (--px-k) until it fits. */
  const E = (t) => window.esc(t);
  const tidy = (t) => String(t == null ? "" : t).replace(/[‐-―−]/g, "-").replace(/\s+/g, " ").trim();
  const sims = () => window.CS_PRACTICE;
  const runs = {};   // module id -> { at, got: [[earned, worth] per step], answered, input }
  function simOf(m){ return sims()[m.sim]; }
  function steps(sim){ return sim.scenarios.flatMap((s, si) => s.steps.map((st, k) => ({ si, k, st }))); }
  function worth(st){ return st.t === "fields" ? st.fields.length : st.t === "order" ? st.items.length : 1; }
  function run(id){ return runs[id] || (runs[id] = { at: 0, got: [], answered: false, input: null }); }
  function saved(id){ return (((window.state || {}).progress || {}).practice || {})[id] || null; }
  const money = (n) => "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmt = (st, v) => st.unit === "$" ? money(v) : st.unit === "%" ? Number(v).toFixed(2) + "%" : String(v);
  // The shuffled order of an order step's items, kept for the run (indices into items).
  function shuffled(r, n){ if(!r.perm || r.perm.length !== n){ const p = [...Array(n).keys()]; for(let i = n - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } if(p.every((x, i) => x === i) && n > 1) [p[0], p[1]] = [p[1], p[0]]; r.perm = p; } return r.perm; }
  function scoreOf(r){ const e = r.got.reduce((a, g) => a + (g ? g[0] : 0), 0), w = r.got.reduce((a, g) => a + (g ? g[1] : 0), 0); return w ? Math.round(100 * e / w) : 0; }

  // ✍️ a Knowledge Check (questions on the lessons) vs 🎯 a simulation (the real work, on a real file)
  const isCheck = (sim) => /knowledge check/i.test(sim.title || "");
  const icon = (sim) => isCheck(sim) ? "✍️" : "🎯";
  const role = () => ((window.COURSE || window.LN_COURSE || {}).role) || "Lien Negotiator";

  // How a line reaches you: a call, an email, or a document on the file (a step can say so itself: via).
  function channel(st){
    if(st.via) return st.via;
    const w = String(st.who || "");
    if(/e-?mail|adjuster|@/i.test(w)) return "email";
    if(/letter|notice|eob|ledger|statement|fax|document|release|payoff|bill\b|bills\b|invoice|form|portal|record|note\b|sheet/i.test(w)) return "doc";
    return "call";
  }
  function channelHtml(st){
    const v = channel(st);
    const head = v === "email" ? `✉️ Email from <b>${E(st.who)}</b>` : v === "doc" ? `📄 On the file: <b>${E(st.who)}</b>` : `📞 On the phone with <b>${E(st.who)}</b>`;
    return `<div class="px-ch px-ch-${v}"><div class="px-ch-h">${head}</div><div class="px-say">${v === "call" ? "“" + E(st.line) + "”" : E(st.line)}</div></div>`;
  }
  // The case file: each brief line as it reads on the document (a "Name: value" line, a ledger line split at " · ", a quote).
  function fileLine(b){
    const t = String(b);
    if(/^["“]/.test(t)) return `<div class="px-dl px-dq">${E(t)}</div>`;
    const kv = /^([A-Z][A-Za-z'’ /&().-]{1,38}):\s+(.+)$/.exec(t);
    if(kv && !/ · /.test(kv[1])) return `<div class="px-dl px-kv"><span>${E(kv[1])}</span><b>${E(kv[2])}</b></div>`;
    if(/ · /.test(t)){ const c = t.split(" · "); return `<div class="px-dl px-row">${c.map((x, i) => `<span class="${/^[−–-]?\s?\$[\d,]+(\.\d+)?$/.test(x.trim()) ? "px-amt" : i === 0 ? "px-c0" : ""}">${E(x)}</span>`).join("")}</div>`; }
    return `<div class="px-dl">${E(t)}</div>`;
  }
  // 📂 The case file as documents: a scenario's brief, read line by line, becomes the papers on the trainee's desk
  // (a fax, an email, a letter or notice, a ledger, a release, an intake form, a CMS note), each drawn as it looks at work.
  const DATE = /\b\d{2}\/\d{2}\/\d{4}\b/;
  function docKind(t){
    if(/\bfax/i.test(t)) return "fax";
    if(/e-?mail|inbox|subject:/i.test(t)) return "email";
    if(/releas(e|or)|indemnif|hold harmless/i.test(t)) return "release";
    if(/ledger|\blog\b|eob|itemi[sz]ation|cost|statement|bill\b|net sheet|closing statement|gross settlement|payoff letters|asserts|lien for dos/i.test(t)) return "ledger";
    if(/letter|notice|payoff|demand|agrees/i.test(t)) return "letter";
    if(/questionnaire|intake|hi card|meds tab|form\b/i.test(t)) return "form";
    if(/call|phone|voicemail/i.test(t)) return "call";
    return "note";
  }
  const KIND = { fax: ["📠", "Fax"], email: ["✉️", "Email"], release: ["📜", "Release"], ledger: ["🧾", "Ledger"], letter: ["📨", "Letter"], form: ["📋", "Form"], call: ["📞", "Call note"], note: ["📝", "CMS note"] };
  function docsOf(sc){
    const head = [], docs = [];
    sc.brief.forEach((b) => {
      const t = String(b);
      if(/^(new file\.\s*)?client:|^today:/i.test(t) || (/^client\b/i.test(t) && !docs.length)) return head.push(t);
      const cont = docs.length && (/^\d{2}\/\d{2}\/\d{4}\s/.test(t) || /^["“…]/.test(t) || /^[A-Z][\w &'.]+\s·\s.*\$/.test(t) && docs[docs.length - 1].kind === "ledger");
      if(cont) return docs[docs.length - 1].lines.push(t);
      const kind = docKind(t), m = /^(.{3,70}?)(:|\s·\s|,\s(?=dated))/.exec(t);
      docs.push({ kind, title: (m && !/^\d{2}\/\d{2}\/\d{4}$/.test(m[1].trim()) ? m[1] : t.slice(0, 48) + (t.length > 48 ? "…" : "")).replace(/^(fax|email|e-mail|letter|notice) from /i, ""), lines: [t] });
    });
    return { head, docs };
  }
  function paper(d){
    const [ic, label] = KIND[d.kind], date = (d.lines.join(" ").replace(/\bDO[BLS]:? \d\d\/\d\d\/\d{4}|\bthe \d\d\/\d\d\/\d{4} crash/g, "").match(DATE) || [""])[0];
    const from = (/from ([^,:·"]+)/i.exec(d.lines[0]) || /^([^:·,']+?)(?:'s|:| ·)/.exec(d.lines[0]) || ["", d.title])[1].trim();
    const body = d.lines.map(fileLine).join("");
    if(d.kind === "email") return `<div class="pp pp-email"><div class="pp-mailh"><b>${E(from)}</b><span>${E(date || "Today")}</span><div class="pp-subj">${E(d.title)}</div><small>to me ▾</small></div><div class="pp-b">${body}</div></div>`;
    if(d.kind === "fax") return `<div class="pp pp-fax"><div class="pp-faxh"><b>FAX TRANSMITTAL</b><span>From: ${E(from)}</span><span>Date: ${E(date || "—")}</span><span>Pages: 1 of 1</span></div><div class="pp-b">${body}</div></div>`;
    if(d.kind === "release") return `<div class="pp pp-release"><div class="pp-rh">SETTLEMENT AND RELEASE AGREEMENT</div><div class="pp-b">${body}</div><div class="pp-sig"><span>Releasor</span><span>Date</span></div></div>`;
    if(d.kind === "form") return `<div class="pp pp-form"><div class="pp-fh">${E(d.title)}</div><div class="pp-b">${body}</div></div>`;
    if(d.kind === "note" || d.kind === "call") return `<div class="pp pp-note"><div class="pp-nh">🗂 CMS · Notes · ${E(date || "today")}</div><div class="pp-b">${body}</div></div>`;
    return `<div class="pp pp-letter"><div class="pp-lh"><b>${E(from)}</b><span>${E(date)}</span></div><div class="pp-b">${body}</div></div>`;
  }
  function trayHtml(id, sc, r){
    if(r.docSc !== sc.title){ r.docSc = sc.title; r.doc = -1; }
    const { head, docs } = docsOf(sc), at = r.doc == null || r.doc < 0 || docs.length < 2 ? -1 : Math.min(r.doc, docs.length - 1);
    return `${head.length ? `<div class="px-hdr">${head.map(fileLine).join("")}</div>` : ""}
      ${docs.length > 1 ? `<div class="px-tray" role="tablist"><button type="button" role="tab" aria-selected="${at < 0}" class="${at < 0 ? "on" : ""}" onclick="CSPractice.doc('${id}',-1)">▦ All papers</button>${docs.map((d, i) => `<button type="button" role="tab" aria-selected="${i === at}" class="${i === at ? "on" : ""}" onclick="CSPractice.doc('${id}',${i})">${KIND[d.kind][0]} ${E(d.title.length > 28 ? d.title.slice(0, 27) + "…" : d.title)}</button>`).join("")}</div>` : ""}
      <div class="px-papers${at < 0 && docs.length > 1 ? " px-spread" : ""}">${docs.map((d, i) => `<div class="px-paper" data-i="${i}"${at < 0 || i === at ? "" : " hidden"}>${paper(d)}</div>`).join("")}</div>`;
  }
  // 🖥 Each task in the app it happens in: Mail, the CMS, Drafts, Sheets, the phone, a checklist.
  function appOf(st){
    const labels = (st.fields || []).map((f) => f.label).join(" ");
    if(st.t === "fields") return /subject|to:|e-?mail/i.test(labels) ? ["mail", "✉️ Mail", "New message"] : /notes?|tasks?|log/i.test(labels) ? ["cms", "🗂 CMS", "Notes & Tasks"] : /file name|name the/i.test(labels + st.q) ? ["docs", "✍️ Drafts", "Save as"] : ["cms", "🗂 CMS", "Case entry"];
    if(st.t === "number") return ["sheet", "📊 Sheets", "Net Settlement Calculations"];
    if(st.t === "order") return ["tasks", "✅ Tasks", "Checklist"];
    if(st.who){ const v = channel(st); return v === "call" ? ["phone", "📞 Phone", "Call in progress · " + st.who] : v === "email" ? ["mail", "✉️ Mail", "Inbox"] : ["docs", "📄 Viewer", st.who]; }
    return ["desk", "🧭 Your desk", "Decide"];
  }
  function dots(sim, r){
    return `<span class="px-dots" aria-hidden="true">${sim.scenarios.map((s, si) => `<span class="${si < steps(sim)[r.at].si ? "done" : si === steps(sim)[r.at].si ? "on" : ""}"></span>`).join("")}</span>`;
  }

  // ✍️ The standard LSH Knowledge Check sheet: a navy header card, then a white worksheet card, centered.
  const course = () => (typeof COURSE !== "undefined" ? COURSE : window.COURSE) || {};
  const kcName = (m) => { const d = (course().days || []).find((x) => x.day === m.day || x.modules.some((y) => y.id === m.id)); return d ? `Day ${d.day} · ${d.title}` : m.title; };
  function kcSheet(m, inner){
    const track = course().track || course().title || "Training";
    return `<div class="px-kcsheet"><header class="px-kc-hero"><span class="px-kc-eye">LSH NEXUS · ${E(String(track).toUpperCase())}</span>
      <h2>✍️ ${E(kcName(m))}</h2><p>Answer every question; each one is graded as you go and your score saves to your account automatically. Finish it before you end the module.</p></header>
      <div class="px-kc-card">${inner}</div></div>`;
  }
  function html(m){
    const sim = simOf(m);
    if(!sim) return `<div class="empty">This practice session isn't set up yet.</div>`;
    const r = run(m.id), all = steps(sim), prev = saved(m.id), kc = isCheck(sim);
    if(r.at >= all.length) return doneHtml(m, sim, r);
    if(r.at === 0 && !r.started && kc) return kcSheet(m, `<div class="px-kc-row"><b>${E(kcName(m))}</b><span><span class="px-kc-count">0 of ${all.length} answered</span><span class="px-pill">Not started</span></span></div>
      <div class="px-kc-intro"><p>${E(sim.intro)}</p>
      <p class="px-meta">${all.filter((x) => !x.st.proc).length} questions + ${all.filter((x) => x.st.proc).length} process questions · graded automatically, out of 100${prev ? ` · your best so far: <b>${prev.best}</b>` : ""}</p>
      <button class="btn btn-primary" type="button" onclick="CSPractice.start('${m.id}')">Start the Knowledge Check →</button></div>`);
    if(r.at === 0 && !r.started) return `<div class="px-card px-intro"><h3>${icon(sim)} ${E(sim.title)}</h3>
      ${kc ? "" : `<p class="px-desk">🗂 You're the <b>${E(role())}</b> on the file. Each scenario lands on your desk as it would at work: read the case file, take the call or the email, run the numbers, write the entries, and decide within your authority.</p>`}
      <p>${E(sim.intro)}</p>
      <p class="px-meta">${kc ? `${all.filter((x) => !x.st.proc).length} questions + ${all.filter((x) => x.st.proc).length} process questions` : `${sim.scenarios.length} scenario${sim.scenarios.length === 1 ? "" : "s"} · ${all.length} step${all.length === 1 ? "" : "s"}`} · scored out of 100${prev ? ` · your best so far: <b>${prev.best}</b>` : ""}</p>
      <button class="btn btn-primary" type="button" onclick="CSPractice.start('${m.id}')">${kc ? "Start the Knowledge Check" : "Start the simulation"} →</button></div>`;
    const cur = all[r.at], sc = sim.scenarios[cur.si], st = cur.st;
    const app = kc ? null : appOf(st);
    const task = kc ? `<div class="px-card px-step">${st.who ? channelHtml(st) : ""}
        ${st.proc ? `<div class="px-tag">🧭 Process question</div>` : ""}<p class="px-q">${E(st.q)}</p>${stepHtml(m, r, st)}</div>`
      : `<div class="px-card px-step px-app px-app-${app[0]}"><div class="px-app-bar"><span class="px-tl"><i></i><i></i><i></i></span><b>${app[1]}</b><span>${E(app[2])}</span></div><div class="px-app-body">${st.who ? channelHtml(st) : ""}
        <div class="px-move">Your move</div><p class="px-q">${E(st.q)}</p>${stepHtml(m, r, st)}</div></div>`;
    if(kc) return kcSheet(m, `<div class="px-kc-row"><b>${E(kcName(m))}</b><span><span class="px-kc-count">${r.at + (r.answered ? 1 : 0)} of ${all.length} answered</span><span class="px-pill px-pill-on">In progress</span><span class="px-kc-count">Score so far: ${scoreOf(r)}</span></span></div>
      <div class="px-kc-task"><span class="px-sq"></span>${st.proc ? "🧭 Process question" : "Question"} ${r.at + 1} <small>of ${all.length}</small></div>
      <div class="px-work px-work-kc">${task}</div>`);
    return `<div class="px-head"><span class="mono">🎯 Scenario ${cur.si + 1} of ${sim.scenarios.length} ${dots(sim, r)} Step ${r.at + 1} of ${all.length}</span><span class="mono">Score so far: ${scoreOf(r)}</span></div>
      <div class="px-work"><section class="px-file" aria-label="Case file"><div class="px-file-h">📂 Case file · <b>${E(sc.title)}</b></div>
        <div class="px-doc px-brief">${trayHtml(m.id, sc, r)}</div></section>${task}</div>`;
  }

  function stepHtml(m, r, st){
    const id = m.id, done = r.answered;
    if(st.t === "choice"){
      return `<div class="px-opts" role="group" aria-label="Answers">${st.options.map((o, i) => {
        const cls = !done ? "" : o.ok ? " ok" : r.input === i ? " bad" : "";
        return `<button class="px-opt${cls}" type="button" ${done ? "disabled" : `onclick="CSPractice.choose('${id}', ${i})"`}>${E(o.a)}</button>`; }).join("")}</div>
        ${done ? `<div class="px-fb ${st.options[r.input].ok ? "ok" : "bad"}">${st.options[r.input].ok ? "✅ " : "✗ "}${E(st.options[r.input].fb)}</div>${nextBtn(id)}` : ""}`;
    }
    if(st.t === "fields"){
      return `<div class="px-fields">${st.fields.map((f, i) => {
        const v = done ? r.input[i] : "", ok = done && fieldOk(f, v);
        return `<label class="field"><span>${E(f.label)}</span><input id="px-${id}-f${i}" ${done ? `value="${E(v)}" disabled` : ""} spellcheck="false" autocomplete="off"></label>
          ${done ? `<div class="px-fb ${ok ? "ok" : "bad"}">${ok ? "✅ Right." : "✗ Expected: <span class=\"mono\">" + E(f.answer) + "</span>"}</div>` : ""}`; }).join("")}</div>
        ${done ? nextBtn(id) : `<button class="btn btn-primary" type="button" onclick="CSPractice.checkFields('${id}')">Check</button>`}`;
    }
    if(st.t === "number"){
      const ok = done && Math.abs(r.input - st.answer) <= st.tol;
      return `<label class="field px-num"><span>${st.unit === "$" ? "Amount ($)" : st.unit === "%" ? "Percent (%)" : "Answer"} · 🧮 type the figure or the math</span><input id="px-${id}-n" inputmode="decimal" placeholder="e.g. 4200 + 850 + 6150" ${done ? `value="${E(r.raw != null ? r.raw : r.input)}" disabled` : `oninput="CSPractice.preview('${id}')" onkeydown="if(event.key==='Enter')CSPractice.checkNumber('${id}')"`} autocomplete="off"></label>
        <div class="px-calc" id="px-${id}-calc">${done && r.raw != null && String(r.raw) !== String(r.input) ? "= " + E(fmt(st, r.input)) : ""}</div>
        ${done ? `<div class="px-fb ${ok ? "ok" : "bad"}">${ok ? "✅ " : `✗ The answer is ${E(fmt(st, st.answer))}. `}${E(st.fb)}</div>${nextBtn(id)}` : `<button class="btn btn-primary" type="button" onclick="CSPractice.checkNumber('${id}')">Check</button>`}`;
    }
    if(st.t === "order"){
      const perm = shuffled(r, st.items.length), picked = r.pick || [];
      if(done) return `<ol class="px-order">${st.items.map((t, i) => { const ok = r.input[i] === i; return `<li class="${ok ? "ok" : "bad"}">${ok ? "✅" : "✗"} ${E(st.items[r.input[i]])}${ok ? "" : ` <span class="px-should">(should be: ${E(t)})</span>`}</li>`; }).join("")}</ol>${nextBtn(id)}`;
      return `<p class="px-meta">Click the steps in the order you'd do them.${picked.length ? ` <button class="btn btn-sm btn-ghost" type="button" onclick="CSPractice.unpick('${id}')">↶ Undo</button>` : ""}</p>
        ${picked.length ? `<ol class="px-order">${picked.map((i) => `<li>${E(st.items[i])}</li>`).join("")}</ol>` : ""}
        <div class="px-opts px-opts-order">${perm.filter((i) => !picked.includes(i)).map((i) => `<button class="px-opt" type="button" onclick="CSPractice.pick('${id}', ${i})">${E(st.items[i])}</button>`).join("")}</div>`;
    }
    return "";
  }
  // a name as people type it: José, Begoña and D’Angelo (a phone's apostrophe) read as Jose, Begona and D'Angelo
  const plain = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[‘’ʼ`´]/g, "'");
  function fieldOk(f, v){ try{ return new RegExp(f.re, "i").test(plain(tidy(v)).replace(/\s*-\s*/g, " - ")); }catch(e){ return false; } }
  function nextBtn(id){ return `<div class="px-next"><button class="btn btn-primary" type="button" onclick="CSPractice.next('${id}')">Next →</button></div>`; }
  // A figure as typed: a number, or the math (+ − × ÷, brackets; 12% is 0.12 unless the answer is itself a percent).
  function evalNum(raw, unit){
    let t = String(raw || "").replace(/[$,\s]/g, "").replace(/[×x]/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-");
    t = unit === "%" ? t.replace(/%/g, "") : t.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
    if(!t || !/^[0-9+\-*/().]+$/.test(t)) return NaN;
    try{ const v = Function(`"use strict";return (${t});`)(); return typeof v === "number" && isFinite(v) ? Math.round(v * 10000) / 10000 : NaN; }catch(e){ return NaN; }
  }

  function doneHtml(m, sim, r){
    const s = scoreOf(r), prev = saved(m.id), all = steps(sim);
    const per = isCheck(sim) ? "" : `<div class="px-review">${sim.scenarios.map((sc, si) => { const g = all.map((x, i) => [x, r.got[i]]).filter(([x, g]) => x.si === si && g); const e = g.reduce((a, [, x]) => a + x[0], 0), w = g.reduce((a, [, x]) => a + x[1], 0); const p = w ? Math.round(100 * e / w) : 0;
      return `<div class="px-rv ${p >= 80 ? "ok" : "bad"}"><span>${E(sc.title)}</span><b>${p}</b></div>`; }).join("")}</div>`;
    if(isCheck(sim)) return kcSheet(m, `<div class="px-kc-row"><b>${E(kcName(m))}</b><span><span class="px-kc-count">${all.length} of ${all.length} answered</span><span class="px-pill px-pill-done">Submitted</span></span></div>
      <div class="px-done"><h3>Score: ${s}/100</h3><p>${s >= 80 ? "Well done: you know today's lessons." : "Go back over the feedback, then try again: aim for 80 or more."}${prev ? ` Your best: <b>${prev.best}</b> (${prev.runs} run${prev.runs === 1 ? "" : "s"}).` : ""}</p>
      <button class="btn btn-ghost" type="button" onclick="CSPractice.reset('${m.id}')">↻ Try again</button></div>`);
    return `<div class="px-card px-done"><h3>${icon(sim)} ${E(sim.title)}: ${s}/100</h3>${per}
      <p>${s >= 80 ? (isCheck(sim) ? "Well done: you know today's lessons." : "Well done: you worked the file the way the job needs it.") : "Go back over the feedback, then try again: aim for 80 or more."}${prev ? ` Your best: <b>${prev.best}</b> (${prev.runs} run${prev.runs === 1 ? "" : "s"}).` : ""}</p>
      <button class="btn btn-ghost" type="button" onclick="CSPractice.reset('${m.id}')">↻ Try again</button></div>`;
  }

  // 📐 One screen: on a laptop or larger the step fits the stage without scrolling; its type steps down until it does.
  function fit(el){
    if(!el || !el.isConnected) return;
    const cols = [...el.querySelectorAll(".px-work > *")];
    [el, ...cols].forEach((x) => x.style.removeProperty("--px-k"));
    if(innerWidth < 1000 || innerHeight < 480) return;   // a phone or a tiny window scrolls as before
    const host = el.closest(".stage-body") || el.parentElement; if(!host) return;
    const bottom = () => host.getBoundingClientRect().bottom - 2;
    const over = () => host.scrollHeight - host.clientHeight > 1 || el.scrollHeight - el.clientHeight > 1;
    // each column (the case file, the task) steps its own type down until its bottom is on screen
    const shrink = (c, min) => { let k = parseFloat(c.style.getPropertyValue("--px-k")) || 1; c.style.setProperty("--px-k", String(k)); while(c.getBoundingClientRect().bottom > bottom() && k > min){ k = Math.round((k - 0.04) * 100) / 100; c.style.setProperty("--px-k", String(k)); } };
    cols.forEach((c) => shrink(c, 0.56));
    // then, if anything is still over (the header, an intro or a result card), the whole step, and the columns again
    let k = 1;
    while(over() && k > 0.56){ k = Math.round((k - 0.04) * 100) / 100; el.style.setProperty("--px-k", String(k)); cols.forEach((c) => shrink(c, 0.48)); }
  }
  const fitAll = () => document.querySelectorAll(".px-box").forEach(fit);
  let rt = 0;
  if(typeof window.addEventListener === "function") window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(fitAll, 80); });
  if(typeof document !== "undefined" && typeof document.addEventListener === "function") document.addEventListener("fullscreenchange", () => setTimeout(fitAll, 120));

  function redraw(id){
    const el = document.getElementById("px-" + id), m = window.moduleById(id); if(!el || !m) return;
    el.innerHTML = html(m); fit(el);
    const f = el.querySelector("input:not([disabled])");
    if(f) f.focus({ preventScroll: true });
    if(innerWidth < 1000 || innerHeight < 480){ const after = el.querySelector(".px-next, .px-done") || el.querySelector(".px-step"); if(after && after.scrollIntoView) after.scrollIntoView({ block: "nearest" }); }
  }
  function record(id, st, earned){ const r = run(id); r.got[r.at] = [earned, worth(st)]; r.answered = true; }
  function current(id){ const m = window.moduleById(id), sim = simOf(m); return steps(sim)[run(id).at].st; }
  function finish(id){
    const m = window.moduleById(id), r = run(id), s = scoreOf(r), st = window.state;
    if(st.isAdmin || !st.progress) return;
    st.progress.practice = st.progress.practice || {};
    const p = st.progress.practice[id] || { best: 0, runs: 0 };
    st.progress.practice[id] = { best: Math.max(p.best || 0, s), last: s, runs: (p.runs || 0) + 1, at: new Date().toISOString(), sim: m.sim };
    window.saveProgress();
  }

  // 🇺🇸 The module's background: light, over the American flag.
  const FLAG = (() => {
    const W = 1235, H = 650, s = H / 13, cw = 494, ch = 7 * s, G = cw / 12, R = 0.0308 * H;
    let stripes = "", d = "";
    for(let i = 0; i < 13; i += 2) stripes += `<rect y="${(i * s).toFixed(1)}" width="${W}" height="${s.toFixed(1)}" fill="#B22234"/>`;
    for(let row = 0; row < 9; row++) for(let c = 0; c < (row % 2 ? 5 : 6); c++){
      const cx = G * (row % 2 ? 2 * c + 2 : 2 * c + 1), cy = ch / 10 * (row + 1);
      for(let k = 0; k < 10; k++){ const a = Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? R * 0.382 : R; d += (k ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy - rr * Math.sin(a)).toFixed(1); }
      d += "Z";
    }
    return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${H}" fill="#fff"/>${stripes}<rect width="${cw}" height="${ch.toFixed(1)}" fill="#3C3B6E"/><path fill="#fff" d="${d}"/></svg>`);
  })();
  const K = (px) => `calc(var(--px-k, 1) * ${px})`;
  const CSS = `
/* 🎯✍️ The practice stage (js/cs-practice.js): light, over the American flag; one screen; the simulation workspace */
.stage-shell:has(.px-box),.stage:has(.px-box){background:linear-gradient(180deg, rgba(244,246,249,.87), rgba(244,246,249,.87)), url("${FLAG}") center / cover no-repeat !important;color:#1A2238;}
.stage:has(.px-box)::before{content:none;}
.stage:has(.px-kcsheet) .stage-title{display:none !important;}
.stage-body:has(.px-kcsheet){display:flex !important;flex-direction:column;justify-content:center;}
.px-kcsheet{max-width:920px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:${K("10px")};font-family:'Plus Jakarta Sans', Inter, system-ui, sans-serif;}
.px-kc-hero{background:#1A2238;border-radius:14px;padding:${K("12px")} ${K("22px")};color:#fff;text-align:center;box-shadow:0 10px 24px -16px rgba(26,34,56,.6);}
.px-kc-eye{display:inline-block;background:linear-gradient(135deg, #E8B84B 0%, #D49A2A 100%);color:#1A2238;border-radius:9999px;padding:2px 12px;font-size:${K("11.5px")};font-weight:800;letter-spacing:.08em;}
.px-kc-hero h2{font-family:Merriweather, Georgia, serif;font-weight:700;font-size:${K("24px")};color:#fff !important;margin:${K("6px")} 0 ${K("4px")};}
.px-kc-hero p{color:#CBD5E1;font-size:${K("13.5px")};font-weight:600;margin:0;}
.px-kc-card{background:#fff;border-radius:14px;border-top:3px solid #E8B84B;box-shadow:0 4px 20px rgba(26,34,56,.08);padding:${K("12px")} ${K("20px")} ${K("14px")};display:flex;flex-direction:column;gap:${K("8px")};}
.px-kc-row{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;color:#1A2238;font-size:${K("14px")};}
.px-kc-row > span{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap;}
.px-kc-count{color:#64748B;font-weight:700;font-variant-numeric:tabular-nums;}
.px-pill{border-radius:9999px;padding:2px 10px;font-size:${K("11.5px")};font-weight:800;text-transform:uppercase;letter-spacing:.04em;background:#F1F5F9;color:#475569;}
.px-pill-on{background:#FEF3C7;color:#B45309;} .px-pill-done{background:#DCFCE7;color:#15803D;}
.px-kc-task{background:#1A2238;color:#fff;border-radius:8px;padding:${K("6px")} 14px;font-weight:800;font-size:${K("14.5px")};display:flex;align-items:center;gap:8px;}
.px-kc-task small{color:#CBD5E1;font-weight:600;} .px-sq{width:10px;height:10px;background:#3B82F6;border-radius:2px;display:inline-block;}
.px-kcsheet .px-work-kc .px-card{box-shadow:none;border:0;padding:0;}
.px-kcsheet .px-q{color:#1A2238;}
.px-kc-intro,.px-kcsheet .px-done{text-align:center;} .px-kc-intro p{font-size:${K("16px")};font-weight:600;color:#1E293B;margin:0 0 8px;}
.px-kcsheet .btn-primary{background:linear-gradient(135deg, #E8B84B 0%, #D49A2A 100%) !important;color:#1A2238 !important;border:0 !important;}
.stage-shell:has(.px-box){box-shadow:0 18px 40px -24px rgba(20,24,48,.45);border:1px solid #DDE1EC;}
.stage:has(.px-box){box-shadow:none;border:1px solid rgba(30,35,64,.1);}
.stage:has(.px-box) .stage-title{color:#1E2340 !important;text-shadow:none !important;font-size:${K("clamp(20px, 1.6vw, 28px)")} !important;margin-bottom:4px !important;padding-bottom:4px !important;text-align:center;}
.stage:has(.px-box) .stage-title::after{background:#B22234 !important;}
.stage:has(.px-box) .stage-chiprow{display:none !important;}
.stage-module:has(.px-box) .stage-body{overflow-y:auto;}
@media (min-width:1000px) and (min-height:480px){ .stage-module:has(.px-box) .stage-body{overflow:hidden !important;} }
.px-box{display:flex;flex-direction:column;gap:${K("8px")};color:#1E2340;max-width:1500px;width:100%;margin:0 auto;}
.px-card{background:#fff;border-radius:14px;padding:${K("14px")} ${K("22px")};box-shadow:0 6px 22px -12px rgba(20,24,48,.35);border:1px solid #E4E7EF;}
.px-head{display:flex;justify-content:center;align-items:center;gap:${K("26px")};flex-wrap:wrap;color:#1E2340 !important;font-size:${K("15px")} !important;font-weight:800;}
.px-head .mono{color:#1E2340 !important;font-weight:800;background:rgba(255,255,255,.9);border-radius:999px;padding:3px 14px;border:1px solid #E1E4EE;display:inline-flex;align-items:center;gap:8px;}
.px-dots{display:inline-flex;gap:5px;} .px-dots span{width:10px;height:10px;border-radius:50%;background:#D5D9E6;} .px-dots span.on{background:#B22234;} .px-dots span.done{background:#3C3B6E;}
.px-work{display:grid;grid-template-columns:minmax(0, 1.3fr) minmax(0, 1fr);gap:${K("12px")};align-items:start;}
.px-work-kc{grid-template-columns:minmax(0, 1fr);max-width:1050px;width:100%;margin:0 auto;}
@media (max-width:999px){ .px-work{grid-template-columns:minmax(0, 1fr);} }
.px-file{background:#FFFDF8;border-radius:14px;border:1px solid #E7DFCF;box-shadow:0 6px 22px -12px rgba(20,24,48,.35);overflow:hidden;}
.px-file-h{background:#1E2340;color:#fff;padding:${K("8px")} ${K("16px")};font-size:${K("15px")};font-weight:700;border-bottom:4px solid #B22234;}
.px-file-h b{color:#F2A65E;}
.px-doc{padding:${K("10px")} ${K("16px")};display:flex;flex-direction:column;gap:${K("5px")};font-size:${K("clamp(15px, calc(.45vw + 10px), 18px)")};line-height:1.35;font-weight:600;}
.px-dl{padding:${K("3px")} 0;border-bottom:1px dashed #E7DFCF;} .px-dl:last-child{border-bottom:0;}
.px-kv{display:grid;grid-template-columns:minmax(6.5em, max-content) 1fr;gap:10px;} .px-kv span{color:#6A6F82;font-weight:700;} .px-kv b,.px-doc b{font-weight:800;font-family:inherit !important;text-transform:none !important;letter-spacing:0 !important;font-size:inherit !important;color:#1E2340 !important;}
.px-row{display:flex;gap:12px;flex-wrap:wrap;align-items:baseline;} .px-row .px-c0{font-family:var(--font-mono, ui-monospace, monospace);font-size:.92em;color:#4A5160;}
.px-row .px-amt{margin-left:auto;font-weight:900;font-family:var(--font-mono, ui-monospace, monospace);}
.px-dq{font-style:italic;color:#7A2A1D;border-left:4px solid #B22234;padding-left:10px;background:#FBF4F2;border-bottom:0;border-radius:4px;}
.px-step{display:flex;flex-direction:column;}
.px-ch{border-radius:12px;padding:${K("8px")} ${K("14px")};margin-bottom:${K("8px")};border:1px solid #D9DEEA;background:#F4F6FB;}
.px-ch-h{font-size:${K("13.5px")};font-weight:800;letter-spacing:.03em;color:#3C3B6E;text-transform:uppercase;}
.px-ch-call{background:#EEF6F0;border-color:#CFE5D6;} .px-ch-call .px-ch-h{color:#11734b;}
.px-ch-doc{background:#FFFDF8;border-color:#E7DFCF;} .px-ch-doc .px-ch-h{color:#7A4A1D;}
.px-ch .px-say{display:block;font-size:${K("clamp(16px, calc(.55vw + 10px), 20px)")} !important;font-weight:700;font-style:italic;margin-top:3px;color:#1E2340;}
.px-move{align-self:center;font-size:${K("12.5px")};font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#B22234;}
.px-tag{display:block;width:fit-content;margin:0 auto ${K("6px")};padding:3px 12px;border-radius:999px;background:#1E2340;color:#F2A65E;font-size:${K("13px")};font-weight:900;letter-spacing:.06em;text-transform:uppercase;}
.px-q{font-size:${K("clamp(19px, calc(.9vw + 9px), 26px)")} !important;font-weight:900 !important;text-align:center;line-height:1.3;color:#1E2340;margin:${K("4px")} 0 ${K("10px")} !important;}
.px-opts{display:flex;flex-direction:column;gap:${K("7px")} !important;max-width:900px;width:100%;margin:0 auto;}
.px-opt{text-align:center !important;padding:${K("10px")} ${K("16px")} !important;border-radius:10px;border:1.5px solid #CFD4E2;background:#fff;color:#1E2340;font:inherit;font-size:${K("clamp(15px, calc(.5vw + 10px), 19px)")} !important;font-weight:700;line-height:1.3;cursor:pointer;min-height:${K("42px")};}
.px-opt:hover:not(:disabled),.px-opt:focus-visible{border-color:#B22234;outline:none;background:#FFF8F6;}
.px-opt:disabled{cursor:default;opacity:.72;}
.px-opt.ok{border-color:#11734b;background:#E3F3EA;opacity:1;} .px-opt.bad{border-color:#b10202;background:#FBE4E1;opacity:1;}
.px-opts-order{display:grid !important;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));max-width:none;}
.px-fb{margin:${K("8px")} auto 0;padding:${K("8px")} ${K("14px")};border-radius:10px;font-size:${K("clamp(14px, calc(.45vw + 10px), 18px)")} !important;font-weight:700;text-align:center;max-width:900px;width:100%;}
.px-fb.ok{background:#E3F3EA;color:#0E5A3A;} .px-fb.bad{background:#FBE4E1;color:#8A1C12;}
.px-fields,.px-num{max-width:900px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:${K("4px")};}
.px-box .field{margin:0 !important;display:flex;flex-direction:column;gap:${K("3px")};}
.px-fields .px-fb{margin-top:0;padding:${K("4px")} ${K("10px")};}
.px-box .field span{font-size:${K("13px")};font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#4A5160;}
.px-fields .field input,.px-num input{width:100%;font-size:${K("18px")};font-weight:700;padding:${K("9px")} 12px;border-radius:10px;border:1.5px solid #CFD4E2;}
.px-calc{text-align:center;font-weight:900;color:#3C3B6E;font-size:${K("17px")};min-height:${K("22px")};}
.px-order{margin:0 auto ${K("8px")};padding-left:26px;display:flex;flex-direction:column;gap:${K("4px")};font-size:${K("clamp(15px, calc(.45vw + 10px), 18px)")} !important;font-weight:700;max-width:900px;width:100%;}
.px-order li.ok{color:#0E5A3A;} .px-order li.bad{color:#8A1C12;} .px-should{font-size:.85em;color:#4A5160;}
.px-meta{font-size:${K("15px")} !important;font-weight:800 !important;text-align:center;margin:0 0 ${K("6px")};}
.px-next{display:flex;justify-content:center;margin-top:${K("8px")};}
.px-step > .btn-primary{align-self:center;margin-top:${K("8px")};}
.px-box .btn{font-size:${K("16px")};font-weight:800;padding:${K("9px")} 22px;}
.px-intro,.px-done{text-align:center;max-width:1000px;width:100%;margin:auto;}
.px-intro h3,.px-done h3{margin:0 0 8px;font-size:${K("clamp(22px, calc(1.3vw + 8px), 32px)")} !important;font-weight:900;color:#1E2340;}
.px-intro p,.px-done p{font-size:${K("clamp(16px, calc(.55vw + 10px), 20px)")};font-weight:700;margin:0 0 10px;}
/* 📂 the documents on the desk */
.px-hdr{display:flex;flex-wrap:wrap;gap:4px 14px;padding-bottom:${K("6px")};border-bottom:1px solid #E2E8F0;margin-bottom:${K("6px")};font-size:.9em;}
.px-hdr .px-dl{border:0;padding:0;}
.px-tray{display:flex;flex-wrap:wrap;gap:${K("5px")};margin-bottom:${K("6px")};}
.px-tray button{border:1px solid #CBD5E1;background:#fff;border-radius:8px 8px 2px 2px;padding:${K("4px")} ${K("10px")};font:inherit;font-size:${K("13px")};font-weight:700;color:#334155;cursor:pointer;}
.px-tray button.on{background:#1A2238;color:#fff;border-color:#1A2238;}
.px-papers{background:#E5E7EB;border-radius:8px;padding:${K("8px")};}
.px-papers.px-spread{display:grid;grid-template-columns:repeat(auto-fit, minmax(230px, 1fr));gap:${K("8px")};align-items:start;}
.px-spread .pp{font-size:.88em;}
.pp{background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.18);padding:${K("10px")} ${K("16px")};color:#111827;font-size:.95em;position:relative;}
.pp .px-dl{border-bottom:0;padding:${K("2px")} 0;}
.pp-lh{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #1A2238;padding-bottom:${K("4px")};margin-bottom:${K("6px")};} .pp-lh b{font-family:Georgia, serif;font-size:1.1em;color:#1A2238;} .pp-lh span{font-size:.85em;color:#475569;}
.pp-faxh{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px;border:2px solid #111;padding:${K("4px")} ${K("8px")};margin-bottom:${K("6px")};font-family:'Courier New', monospace;font-size:.85em;} .pp-faxh b{grid-column:1 / -1;letter-spacing:.2em;}
.pp-fax .pp-b{font-family:'Courier New', monospace;}
.pp-mailh{display:grid;grid-template-columns:1fr auto;gap:0 10px;border-bottom:1px solid #E5E7EB;padding-bottom:${K("4px")};margin-bottom:${K("6px")};} .pp-mailh span,.pp-mailh small{color:#5F6368;font-size:.85em;} .pp-subj{grid-column:1 / -1;font-weight:700;font-size:1.05em;}
.pp-rh{text-align:center;font-family:Georgia, serif;font-weight:700;letter-spacing:.06em;border-bottom:1px solid #111;margin-bottom:${K("6px")};} .pp-release .pp-b{font-family:Georgia, serif;}
.pp-sig{display:flex;gap:30px;margin-top:${K("10px")};} .pp-sig span{flex:1;border-top:1px solid #111;font-size:.8em;color:#475569;padding-top:2px;}
.pp-fh{background:#1A2238;color:#fff;font-weight:700;padding:${K("3px")} ${K("8px")};margin:-${K("10px")} -${K("16px")} ${K("6px")};font-size:.9em;}
.pp-form .px-dl{border:1px solid #CBD5E1;border-radius:4px;padding:${K("3px")} ${K("6px")};margin-bottom:${K("3px")};}
.pp-note{background:#FFFBEB;border-left:4px solid #E8B84B;} .pp-nh{font-size:.8em;font-weight:800;color:#B45309;margin-bottom:${K("4px")};}
/* 🖥 the task in its app */
.px-app{padding:0 !important;overflow:hidden;}
.px-app-bar{display:flex;align-items:center;gap:10px;background:#1A2238;color:#fff;padding:${K("6px")} ${K("12px")};font-size:${K("13.5px")};}
.px-app-bar b{color:#E8B84B;} .px-app-bar span:last-child{color:#CBD5E1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
.px-tl{display:inline-flex;gap:5px;} .px-tl i{width:10px;height:10px;border-radius:50%;background:#FF5F57;} .px-tl i:nth-child(2){background:#FEBC2E;} .px-tl i:nth-child(3){background:#28C840;}
.px-app-body{padding:${K("10px")} ${K("18px")} ${K("12px")};display:flex;flex-direction:column;}
.px-app-mail .px-app-bar{background:#0B57D0;} .px-app-mail .px-app-bar b{color:#fff;}
.px-app-sheet .px-app-bar{background:#0F9D58;} .px-app-sheet .px-app-bar b{color:#fff;}
.px-app-sheet .px-num input{font-family:Arial, sans-serif;border-radius:0 !important;border:2px solid #1A73E8 !important;}
.px-app-phone .px-app-bar{background:#064E3B;} .px-app-phone .px-app-bar b{color:#34D399;}
.px-app-cms .px-app-bar{background:#253052;}
.px-desk{background:#F4F6FB;border-radius:10px;padding:8px 14px;border-left:5px solid #B22234;text-align:left;}
.px-review{display:flex;flex-direction:column;gap:6px;max-width:720px;margin:0 auto 12px;}
.px-rv{display:flex;justify-content:space-between;gap:12px;padding:6px 14px;border-radius:10px;font-weight:800;font-size:${K("17px")};}
.px-rv.ok{background:#E3F3EA;color:#0E5A3A;} .px-rv.bad{background:#FBE4E1;color:#8A1C12;}
`;
  if(typeof document !== "undefined" && document.getElementById && document.createElement && !document.getElementById("px-style")){ const s = document.createElement("style"); s.id = "px-style"; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }

  // 🎯 What a Skill Activity slide shows: the papers in its case file and the apps its tasks are done in.
  function brief(m){ const sim = simOf(m); if(!sim) return null; const docs = [], apps = [];
    sim.scenarios.forEach((sc) => docsOf(sc).docs.forEach((d) => docs.push(KIND[d.kind][0] + " " + d.title)));
    steps(sim).forEach((x) => { const a = appOf(x.st); if(!apps.includes(a[1])) apps.push(a[1]); });
    return { title: sim.title, intro: sim.intro, scenarios: sim.scenarios.map((sc) => ({ title: sc.title, n: sc.steps.length })), docs, apps, best: (saved(m.id) || {}).best }; }
  window.CSPractice = {
    brief,
    doc(id, i){ const r = run(id); r.doc = i; const el = document.getElementById("px-" + id); if(!el) return; el.querySelectorAll(".px-paper").forEach((x) => { x.hidden = i >= 0 && Number(x.dataset.i) !== i; }); const pp = el.querySelector(".px-papers"); if(pp) pp.classList.toggle("px-spread", i < 0); el.querySelectorAll(".px-tray button").forEach((b, j) => { b.classList.toggle("on", j === i + 1); b.setAttribute("aria-selected", String(j === i + 1)); }); fit(el); },
    sims: () => sims(), steps: (sim) => steps(sim), fieldOk, evalNum, fit,
    html: (m) => { setTimeout(() => fit(document.getElementById("px-" + m.id)), 0); return `<div class="px-box" id="px-${m.id}">${html(m)}</div>`; },
    start(id){ const r = run(id); r.started = true; redraw(id); },
    choose(id, i){ const st = current(id), r = run(id); if(r.answered) return; r.input = i; record(id, st, st.options[i].ok ? 1 : 0); redraw(id); },
    checkFields(id){ const st = current(id), r = run(id); const v = st.fields.map((f, i) => (document.getElementById(`px-${id}-f${i}`) || {}).value || "");
      if(v.some((x) => !x.trim())){ window.toast("Fill in every box first."); return; }
      r.input = v; record(id, st, st.fields.filter((f, i) => fieldOk(f, v[i])).length); redraw(id); },
    preview(id){ const st = current(id), raw = (document.getElementById(`px-${id}-n`) || {}).value || "", out = document.getElementById(`px-${id}-calc`); if(!out) return;
      const v = evalNum(raw, st.unit); out.textContent = /[+\-*/×÷()%]/.test(raw.replace(/^-/, "").replace(st.unit === "%" ? /%$/ : /$^/, "")) && !isNaN(v) ? "= " + fmt(st, v) : ""; },
    checkNumber(id){ const st = current(id), r = run(id); if(r.answered) return; const raw = ((document.getElementById(`px-${id}-n`) || {}).value || "").trim(), v = evalNum(raw, st.unit);
      if(raw === "" || isNaN(v)){ window.toast("Enter a number, or the math (e.g. 4200 + 850)."); return; }
      r.raw = raw; r.input = v; record(id, st, Math.abs(v - st.answer) <= st.tol ? 1 : 0); redraw(id); },
    pick(id, i){ const st = current(id), r = run(id); r.pick = (r.pick || []).concat(i);
      if(r.pick.length === st.items.length){ r.input = r.pick; record(id, st, r.pick.filter((x, j) => x === j).length); }
      redraw(id); },
    unpick(id){ const r = run(id); r.pick = (r.pick || []).slice(0, -1); redraw(id); },
    next(id){ const r = run(id), m = window.moduleById(id), n = steps(simOf(m)).length;
      r.at++; r.answered = false; r.input = null; r.raw = null; r.pick = null; r.perm = null;
      if(r.at >= n) finish(id); redraw(id); },
    reset(id){ runs[id] = { at: 0, got: [], answered: false, input: null, started: true }; redraw(id); },
    score: (id) => scoreOf(run(id)),
    // Where a run is: the step index, how many steps, and the step itself (the checks play every sim with it).
    where(id){ const m = window.moduleById(id), all = steps(simOf(m)), r = run(id); return { at: r.at, n: all.length, started: !!r.started, step: all[r.at] ? all[r.at].st : null }; }
  };
})();
