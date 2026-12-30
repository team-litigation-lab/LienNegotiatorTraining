/* ============================================================
   🏅 The Scorecard: every graded piece of the Lien Negotiator course in one place, against one pass mark (80).
   The same scoring as the Closing Specialist Track's js/cs-scorecard.js (its Lien Desk case work and process
   questions, copied here), on this course's days (js/ln-course.js, window.LN_COURSE):
     Case work           each "lab" module: the Lien Desk's automated grade for the day (dayProgress[<day>].deskScore,
                         the Worker's copy of the grade saved with the work), explained part by part from the desk's grade
     Net Sheet           each "netsheet" module: the share of lines that tied out at the last ✓ Check of that sheet
                         (progress.desk.cases[<case>].checks[<stage>]; a line shown with "Show me" earns nothing)
     Process questions   each "questions" module: the answer grader's score (progress.answerGrades[<module>])
   For each day: the day's score (the average of its graded pieces) and a result:
     Passed       the day's steps are done and every graded piece is at the pass mark or above
     Needs work   a graded piece is below the pass mark
     In progress  started, with something still to do
     Not started
   and a remark written from the scores. The course is "Ready for certification" when every day is Passed.
   The pages are the standard LSH Scorecard (js/lsh-scorecard.js, plugged in by js/ln-scorecard-setup.js): trainees open
   🏅 Scorecard in the top bar (their own card); trainers open 🏅 Scorecards (every approved trainee, by batch, read
   again by itself while the page is open).
   Nothing new is saved: it reads trainee:<id> (dayProgress) and progress:<id> (answerGrades, answers, desk).
   ============================================================ */
(function(){
"use strict";
const PASS = 80;
const COURSE = () => window.LN_COURSE;
const isNum = (v) => typeof v === "number" && isFinite(v);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const passLine = (v) => v >= PASS ? `${PASS} passes: this passes.` : `${PASS} passes: this is below the pass mark.`;
const dayProg = (d, rec) => ((rec || {}).dayProgress || {})[d.day] || ((rec || {}).dayProgress || {})[String(d.day)] || {};
const deskCase = (prog) => { const d = (prog || {}).desk; return (d && d.cases && d.caseId != null && d.cases[d.caseId]) || null; };
const sheetCheck = (prog, stage) => { const w = deskCase(prog), c = w && w.checks && w.checks[stage]; return c && isNum(c.passed) && isNum(c.total) && c.total > 0 ? c : null; };

// The graded pieces of a day, in the order the trainee meets them.
function piecesOf(d, rec, prog){
  const dp = dayProg(d, rec), ag = (prog || {}).answerGrades || {};
  const out = [];
  d.modules.forEach((m) => {
    if(m.kind === "lab") out.push({ kind: "case", label: "Case work", title: m.title, score: isNum(dp.deskScore) ? dp.deskScore : null });
    const px = ((prog || {}).practice || {})[m.id];   // 🧪 the staff edition's Practice Lab session (one added after they finished the day isn't asked of them)
    if(m.kind === "practice" && (px || !(dp.done && dp.doneAt && String(dp.doneAt) < m.since))) out.push({ kind: "practice", label: "Practice Lab", title: m.title, score: px && isNum(px.best) ? px.best : null });
    if(m.kind === "netsheet"){ const c = sheetCheck(prog, m.stage); out.push({ kind: "netsheet", label: "Net Sheet", title: m.title, score: c ? Math.round(c.passed / c.total * 100) : null }); }
    if(m.kind === "questions") out.push({ kind: "questions", label: "Process questions", title: m.title, score: ag[m.id] && isNum(ag[m.id].score) ? ag[m.id].score : null });
  });
  return { pieces: out, done: !!dp.done, started: !!(dp.done || dp.step || Object.keys(dp.modules || {}).length) };
}

function dayCard(d, rec, prog){
  const { pieces, done, started } = piecesOf(d, rec, prog);
  const scored = pieces.filter((p) => isNum(p.score));
  const score = scored.length ? Math.round(scored.reduce((s, p) => s + p.score, 0) / scored.length) : null;
  const low = scored.filter((p) => p.score < PASS), missing = pieces.filter((p) => !isNum(p.score));
  let result = "Not started";
  if(low.length) result = "Needs work";
  else if(done && !missing.length) result = "Passed";
  else if(started || scored.length) result = "In progress";
  let remark;
  if(result === "Passed") remark = !pieces.length ? "Done: every step of the day completed (nothing graded on this day)." : score >= 95 ? "Excellent: every piece well above the pass mark." : "Passed: every graded piece is at the pass mark or above.";
  else if(result === "Needs work") remark = `Below ${PASS}: ${low.map((p) => `${p.label.toLowerCase()} (${p.score})`).join(", ")}. Go back over the feedback and try again.`;
  else if(result === "In progress") remark = [missing.length ? `Still to do: ${missing.map((p) => p.label.toLowerCase()).join(", ")}.` : "", done ? "" : "Finish the day's steps."].filter(Boolean).join(" ");
  else remark = "Not started yet.";
  return { day: d.day, title: d.title, pieces, score, done, result, remark };
}

function compute(rec, prog){
  const days = COURSE().days.map((d) => dayCard(d, rec, prog));
  const scored = days.filter((x) => isNum(x.score));
  const all = days.flatMap((x) => x.pieces), graded = all.filter((p) => isNum(p.score));
  return {
    days,
    daysDone: days.filter((x) => x.done).length,
    average: scored.length ? Math.round(scored.reduce((s, x) => s + x.score, 0) / scored.length) : null,
    piecesPassed: graded.filter((p) => p.score >= PASS).length, piecesTotal: all.length,
    result: days.every((x) => x.result === "Passed") ? "Ready for certification" : days.some((x) => x.result === "Needs work") ? "Needs work" : days.some((x) => x.result !== "Not started") ? "In progress" : "Not started"
  };
}

/* ---------- 🧾 why each score: a row per graded piece, explained from what the course already saved ----------
   Case work: the Lien Desk's grade, kept in progress.desk.cases[<case>].grade[<stage>] {score, items: label, max, got, note}.
   Net Sheet: progress.desk.cases[<case>].checks[<stage>] {passed, total, ok, revealed}.
   Process questions: answerGrades[<module>] {score, covered, total, per: [{c, t, w}]}, and the saved answers (the
   concepts an answer missed are named only when re-checking that answer gives the count the grader saved). */
function deskGrade(prog, stage){ const w = deskCase(prog); return (w && w.grade && w.grade[stage]) || null; }
function caseRow(d, m, rec, prog){
  const dp = dayProg(d, rec), s = isNum(dp.deskScore) ? dp.deskScore : null;
  if(s == null) return { name: m.title, sub: "Case work · not graded yet", score: null,
    why: ["Not graded yet, so it isn't in the day's score."], great: [], wrong: [], better: ["Work the case in the Lien Desk: the automated grader scores it as you go."] };
  const g = deskGrade(prog, m.stage), items = g && g.score === s && Array.isArray(g.items) ? g.items : null;
  const pts = (i) => `${i.got}/${i.max}`;
  if(!items) return { name: m.title, sub: "Case work · Lien Desk grader", score: s,
    why: [`The Lien Desk's automated grader: ${s} of 100 points.`, passLine(s)],
    great: s >= PASS ? [`Passed at ${s}: most of the case work done right.`] : [],
    wrong: s < 100 ? [`${100 - s} of the 100 points were lost. Which parts lost them wasn't saved with this score.`] : [],
    better: s < 100 ? ["Open the Lien Desk: its score card lists each part's points, so you can see what's left to finish."] : [] };
  const full = items.filter((i) => i.got >= i.max), lost = items.filter((i) => i.got < i.max);
  return { name: m.title, sub: "Case work · Lien Desk grader", score: s,
    why: [`The Lien Desk's automated grader: the points of its ${items.length} parts add up to ${s} of 100.`,
      `By part: ${items.map((i) => pts(i)).join(" · ")}.`, passLine(s)],
    great: full.map((i) => `${i.label}: full marks (${pts(i)}).`),
    wrong: lost.map((i) => `${i.label}: ${pts(i)}${i.note ? ` (${i.note})` : ""}.`),
    better: lost.map((i) => `${i.label}: finish it in the Lien Desk (${Math.round((i.max - i.got) * 10) / 10} points to gain).`) };
}
function netsheetRow(d, m, prog){
  const c = sheetCheck(prog, m.stage);
  if(!c) return { name: m.title, sub: "Net Sheet · not checked yet", score: null,
    why: ["Not checked yet, so it isn't in the day's score."], great: [], wrong: [], better: ["Fill in the Net Sheet, then press ✓ Check: each line that ties out counts."] };
  const s = Math.round(c.passed / c.total * 100), off = c.total - c.passed, shown = isNum(c.revealed) ? c.revealed : 0;
  return { name: m.title, sub: `Net Sheet · ${c.passed} of ${plural(c.total, "line")} tie out`, score: s,
    why: [`At the last ✓ Check, ${c.passed} of ${plural(c.total, "line")} tied out: ${s} of 100.`, shown ? `${plural(shown, "line")} shown with "Show me" earned no credit.` : "", passLine(s)].filter(Boolean),
    great: c.ok ? ["Every line ties out."] : c.passed ? [`${plural(c.passed, "line")} tie out.`] : [],
    wrong: off ? [`${plural(off, "line")} didn't tie out${shown ? ` (or were shown with "Show me")` : ""}.`] : [],
    better: off ? ["Fix the lines that don't tie out (square each balance with the PIP log and the agreed amounts), then press ✓ Check again without \"Show me\"."] : [] };
}
function questionsRow(d, m, prog){
  const g = ((prog || {}).answerGrades || {})[m.id];
  if(!g || !isNum(g.score)) return { name: m.title, sub: "Process questions · not checked yet", score: null,
    why: ["Not checked yet, so it isn't in the day's score."], great: [], wrong: [], better: ["Answer every question, then press Check to have the answer grader score them."] };
  const s = g.score, per = Array.isArray(g.per) ? g.per : null, qs = m.questions || [];
  const answers = (((prog || {}).answers || {})[m.id]) || [];
  const missedOf = (j, x) => {   // the concepts an answer missed, only when re-checking it matches what the grader saved
    const q = qs[j]; if(!q || typeof window.gradeAnswer !== "function") return [];
    const r = window.gradeAnswer(q, answers[j]); if(r.covered !== x.c || r.total !== x.t) return [];
    return (q.keys || []).filter((_, k) => !r.hit[k]).map((grp) => grp[0]);
  };
  const why = [`The answer grader: ${isNum(g.covered) && isNum(g.total) ? `${g.covered} of ${g.total} key concepts covered` : "the share of key concepts covered"}${per ? ` across ${plural(per.length, "question")}` : ""}.`];
  const short = per ? per.filter((x) => x.w < 25).length : 0;
  if(short) why.push(`${plural(short, "answer")} under 25 words earned at most half.`);
  why.push(passLine(s));
  if(!per) return { name: m.title, sub: "Process questions · answer grader", score: s, why,
    great: s >= PASS ? [`Passed at ${s}: most of the key concepts covered.`] : isNum(g.covered) && g.covered ? [`${g.covered} key concepts covered.`] : [],
    wrong: s < 100 ? [isNum(g.covered) && isNum(g.total) && g.total > g.covered ? `${g.total - g.covered} key concepts not covered. Which questions missed them wasn't saved with this score.` : `${100 - s} of the 100 points were lost. Which questions lost them wasn't saved with this score.`] : [],
    better: s < 100 ? ["Re-read your answers against the lesson, add the missing concepts in full sentences, then Check again."] : [] };
  const great = [], wrong = [], better = [];
  per.forEach((x, j) => {
    const n = `Q${j + 1}`, miss = missedOf(j, x);
    if(x.c >= x.t && x.w >= 25) great.push(`${n}: every key concept covered (${x.c}/${x.t}).`);
    if(x.c < x.t) wrong.push(`${n}: ${x.c} of ${x.t} key concepts${miss.length ? `; missed: ${miss.join(", ")}` : ""}.`);
    if(x.w < 25) wrong.push(`${n}: under 25 words, so it earned at most half.`);
    if(x.c < x.t || x.w < 25) better.push(`${n}: ${[x.c < x.t ? (miss.length ? `cover ${miss.join(", ")}` : "add the missing concepts") : "", x.w < 25 ? "explain it in 25 words or more" : ""].filter(Boolean).join(", and ")}.`);
  });
  if(better.length) better.push("Then press Check again.");
  return { name: m.title, sub: `Process questions · ${plural(per.length, "question")}`, score: s, why, great, wrong, better };
}
// (from Lien Verification's js/cs-scorecard.js)
function practiceRow(d, m, prog){
  const r = ((prog || {}).practice || {})[m.id];
  if(!r || !isNum(r.best)) return { name: m.title, sub: "Practice · not run yet", score: null,
    why: ["Not run yet, so it isn't in the day's score."], great: [], wrong: [], better: [`Open ${m.title} in Day ${d.day}'s steps and play it through (${PASS} passes).`] };
  const runs = r.runs || 1, b = r.best;
  return { name: m.title, sub: `Practice · best of ${plural(runs, "run")}`, score: b,
    why: [runs > 1 ? `Best of ${plural(runs, "run")}${isNum(r.last) ? ` (last run ${r.last})` : ""}: a lower run never lowers it.` : "1 run so far.",
      "Points earned out of the points there are, out of 100.", passLine(b)],
    great: b >= 100 ? ["Every step answered right."] : b >= PASS ? [`Passed at ${b}: most of the steps answered right.`] : b > 0 ? [`${b} of the 100 points earned.`] : [],
    wrong: b < 100 ? [`${100 - b} of the 100 points were lost. Which steps were missed wasn't recorded: the session shows each step's feedback during the run only.`] : [],
    better: b >= 100 ? [] : [b >= PASS ? "Practice again to lift the score: read each step's feedback before moving on." : `Go back over the feedback, then practice again: aim for ${PASS} or more.`] };
}
function rowsOf(d, rec, prog){
  const out = [];
  d.modules.forEach((m) => {
    if(m.kind === "lab") out.push(caseRow(d, m, rec, prog));
    if(m.kind === "netsheet") out.push(netsheetRow(d, m, prog));
    if(m.kind === "practice") out.push(practiceRow(d, m, prog));
    if(m.kind === "questions") out.push(questionsRow(d, m, prog));
  });
  return out;
}

/* ---------- 🏅 the pages: the standard LSH Scorecard (js/lsh-scorecard.js, set up for this course in js/ln-scorecard-setup.js) ---------- */
// One trainee's card in the standard format.
function cardHtml(rec, prog){
  const id = (rec || {}).id || "", extra = { ["trainee:" + id]: rec, ["progress:" + id]: prog || {} };
  const c = window.LNScoreSetup.compute(rec || {}, extra);
  return LSHScorecard.cardHtml({ id, name: (rec || {}).name || id, batch: LSHScorecard.batchShow((rec || {}).batch), rec, extra, c });
}
// 🏅 Scorecard, the trainee's own page. It is read again whenever their scores have changed since it was last drawn.
let mineSig = "";
function view(){
  const S = window.state, sig = JSON.stringify(compute(S.trainee, S.progress));
  if(sig !== mineSig){ mineSig = sig; setTimeout(() => LSHScorecard.reloadMine(), 0); }
  return LSHScorecard.mineHtml();
}
// 🏅 Scorecards, the trainers' page: every approved trainee, by batch, kept up to date by itself.
function adminView(){ return LSHScorecard.adminHtml(); }
function openAdmin(){ window.goto("scorecards"); }

window.LNScore = { PASS, compute, rowsOf, cardHtml, view, adminView, openAdmin };
})();
