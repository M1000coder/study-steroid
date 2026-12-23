import fs from "node:fs";import assert from "node:assert";
const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const core=html.match(/\/\*CORE_START\*\/([\s\S]*?)\/\*CORE_END\*\//)[1];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let n=0;const t=(name,fn)=>{fn();n++;console.log("✓",name)};
const now=Date.UTC(2026,0,15,12);
t("SM-2 first good = 1 day, second = 6",()=>{let c=C.sm2({ease:2.5,reps:0,interval:0},4,now);
 assert.equal(c.interval,1);c=C.sm2(c,4,now);assert.equal(c.interval,6);assert.equal(c.reps,2)});
t("SM-2 fail resets reps, lapse++, ease drops but >=1.3",()=>{let c=C.sm2({ease:1.35,reps:5,interval:30},0,now);
 assert.equal(c.reps,0);assert.equal(c.lapses,1);assert.ok(c.ease>=1.3)});
t("SM-2 easy grows interval by ease",()=>{const c=C.sm2({ease:2.5,reps:3,interval:10},5,now);assert.equal(c.interval,25);assert.ok(c.due>now)});
t("quiz from text: blanks, 4 options, answer included",()=>{
 const txt="Photosynthesis converts sunlight and carbon dioxide into oxygen and glucose inside chloroplasts. Mitochondria release energy from glucose through cellular respiration in the cytoplasm. The ribosome builds proteins by linking amino acids together in long chains. Chlorophyll pigment absorbs blue and red light most strongly during photosynthesis.";
 const q=C.generateQuiz(txt,4,7);assert.ok(q.length>=2);
 q.forEach(x=>{assert.ok(x.q.includes("_____"));assert.equal(x.options.length,4);assert.ok(x.options.includes(x.answer));
  assert.equal(new Set(x.options).size,4)})});
t("quiz on tiny text returns [] not crash",()=>assert.deepEqual(C.generateQuiz("hi.",4,1),[]));
t("stats: due, retention, streak, focus",()=>{const cards=[{due:0},{due:now+9e9}];
 const log=[{at:now,grade:4},{at:now-864e5,grade:1},{at:now,type:"focus",minutes:25}];
 const s=C.computeStats(cards,log,now);assert.equal(s.due,1);assert.equal(s.retention,50);
 assert.equal(s.streak,2);assert.equal(s.focusMin,25);assert.equal(s.last7.length,7)});
t("pomodoro plan alternates, no trailing break",()=>{const p=C.pomoPlan(25,5,4);
 assert.equal(p.length,7);assert.equal(p.at(-1).kind,"focus");assert.equal(p.filter(x=>x.kind==="focus").length,4)});
t("html: mobile viewport, localStorage, import/export",()=>{
 assert.ok(html.includes("viewport"));assert.ok(html.includes("localStorage"));
 assert.ok(html.includes("Export JSON")&&html.includes("Import JSON"))});
console.log(`\n${n}/${n} tests passed`);
