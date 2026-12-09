// Run from the project root: node scripts/test-advanced.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript-legacy';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const temp = await mkdtemp(join(tmpdir(), 'interview-hub-test-'));
for (const file of ['data/examBank','services/professionalStudy','services/career','services/advancedStudy']) {
  const source = await readFile(new URL(`../src/${file}.ts`, import.meta.url), 'utf8');
  const js = ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
  await mkdir(join(temp,file.split('/')[0]),{recursive:true});
  await writeFile(join(temp,`${file}.js`),js);
}
const require = createRequire(join(temp,'test.cjs'));
const a = require('./services/advancedStudy.js');
const p = require('./services/professionalStudy.js');
const career = require('./services/career.js');
const {examBank} = require('./data/examBank.js');
await rm(temp,{recursive:true,force:true});
const now = Date.now();
const questions = Array.from({ length: 40 }, (_, i) => ({ id: `Q${i + 1}`, moduleId: 'M01', topicId: 'M01-1', question: `Question ${i + 1}`, answer: 'Answer', difficulty: 'Easy' }));
let passed = 0;
function test(name, fn) { fn(); passed++; console.log('PASS', name); }
function storage() { const map = new Map(); return { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) }; }
test('Random questions are unique; source order remains unchanged', () => { const ids = questions.map(x => x.id); const sample = a.sampleQuestions(questions, 30, () => 0.5); assert.equal(new Set(sample.map(x => x.id)).size, 30); assert.deepEqual(questions.map(x => x.id), ids); assert.equal(a.sampleQuestions(questions.slice(0, 2), 30).length, 2); });
test('Countdown uses deadline and never goes negative', () => { assert.equal(a.secondsRemaining(now + 1500, now), 2); assert.equal(a.secondsRemaining(now - 1, now), 0); });
test('Review intervals and 30-day cap', () => { assert.equal(a.nextReview(undefined, 'Need Practice', now).due, now + 600000); assert.equal(a.nextReview(undefined, 'Learning', now).interval, 1); assert.equal(a.nextReview(undefined, 'Confident', now).interval, 3); assert.equal(a.nextReview({ due: now, interval: 20, reviews: 4 }, 'Confident', now).interval, 30); });
test('Review queue includes due and unscheduled weak questions', () => { const [x, y, z] = questions; const reviews = { [x.id]: { due: now + 1, interval: 1, reviews: 1 }, [y.id]: { due: now, interval: 1, reviews: 1 } }; assert.deepEqual(a.dueQuestions([x, y, z], reviews, { [x.id]: 'Need Practice', [z.id]: 'Learning' }, now).map(x => x.id), [z.id, y.id]); });
test('Backup round trip and unrelated storage preservation', () => { const s = storage(); s.setItem('lessonNotes', '{"M01-1":"note"}'); s.setItem(a.advancedKey, JSON.stringify(a.emptyAdvanced())); s.setItem('unrelated', 'keep'); const b = a.parseBackup(JSON.stringify(a.createBackup(s))); s.setItem('lessonNotes', '{}'); s.setItem('questionBookmarks', '["Q001"]'); a.restoreBackup(b, s); assert.equal(s.getItem('lessonNotes'), '{"M01-1":"note"}'); assert.equal(s.getItem('questionBookmarks'), null); assert.equal(s.getItem('unrelated'), 'keep'); });
test('Invalid backup is rejected', () => { const b = a.createBackup(storage()); b.data.questionRatings = '{"Q001":"INVALID"}'; assert.throws(() => a.parseBackup(JSON.stringify(b))); b.data.questionRatings = null; b.data.unrelated = 'x'; assert.throws(() => a.parseBackup(JSON.stringify(b))); });
test('Failed restore rolls back prior data', () => { const s = storage(); s.setItem('lessonNotes', '{"M01-1":"current"}'); const original = s.setItem; const b = a.createBackup(s); b.data.lessonNotes = '{"M01-1":"new"}'; b.data.questionRatings = '{"Q001":"Learning"}'; let fail = true; s.setItem = (k, v) => { if (k === 'questionRatings' && fail) { fail = false; throw Error('quota'); } original(k, v); }; assert.throws(() => a.restoreBackup(b, s), /Previous data was restored/); assert.equal(s.getItem('lessonNotes'), '{"M01-1":"current"}'); });
test('Original exam bank has 56 unique valid questions', () => {assert.equal(examBank.length,56);assert.equal(new Set(examBank.map(q=>q.id)).size,56);assert.ok(examBank.every(q=>q.choices.length===4&&new Set(q.choices).size===4&&q.correct>=0&&q.correct<4&&q.explanation));});
test('Full exam contains 40 unique questions with intended chapter quotas',()=>{const e=p.examSelection('Full exam',()=>.4);assert.equal(e.length,40);assert.equal(new Set(e.map(q=>q.id)).size,40);assert.deepEqual([1,2,3,4,5,6].map(c=>e.filter(q=>q.chapter===c).length),[8,6,4,11,9,2]);});
test('Short exams remain within chapter and question limits',()=>{assert.equal(p.examSelection('Quick quiz').length,10);for(let i=1;i<=6;i++){const items=p.examSelection(`Chapter ${i}`);assert.ok(items.length>0&&items.length<=10&&items.every(q=>q.chapter===i));}});
test('Exam grade: 26 passes; 25 fails; unanswered incorrect',()=>{const e=p.examSelection('Full exam');const answers=Object.fromEntries(e.slice(0,26).map(q=>[q.id,q.correct]));assert.deepEqual(p.gradeExam(e,answers),{correct:26,total:40,percent:65,passed:true});delete answers[e[0].id];assert.equal(p.gradeExam(e,answers).passed,false);assert.equal(p.gradeExam(e,{}).correct,0);});
test('Readiness weights sum to 100 and empty progress is zero',()=>{const base={mastered:0,topics:62,confident:0,questions:330,solved:0,coding:100,known:0,cards:330,exam:0,star:0,starTotal:15};assert.equal(p.readiness(base),0);assert.equal(p.readiness({...base,mastered:62,confident:330,solved:100,known:330,exam:100,star:15}),100);assert.equal(p.readiness({...base,mastered:62}),25);});
test('Studio validation rejects invalid theme, rating and project',()=>{const v=p.emptyProfessional();assert.ok(p.validProfessional(v));assert.ok(!p.validProfessional({...v,theme:'invalid'}));assert.ok(!p.validProfessional({...v,cards:{Q001:'Invalid'}}));assert.ok(!p.validProfessional({...v,projects:[{}]}));});
test('New backup includes Studio and legacy backups preserve Studio data',()=>{const s=storage();const v={...p.emptyProfessional(),theme:'light',cards:{Q001:'Known'}};s.setItem(p.professionalKey,JSON.stringify(v));const b=a.createBackup(s);assert.equal(b.data[p.professionalKey],JSON.stringify(v));const old=structuredClone(b);delete old.data[p.professionalKey];a.restoreBackup(a.parseBackup(JSON.stringify(old)),s);assert.equal(s.getItem(p.professionalKey),JSON.stringify(v));s.removeItem(p.professionalKey);a.restoreBackup(b,s);assert.equal(s.getItem(p.professionalKey),JSON.stringify(v));});
test('Invalid Studio backup is rejected before restore',()=>{const b=a.createBackup(storage());b.data[p.professionalKey]='{"theme":"invalid"}';assert.throws(()=>a.parseBackup(JSON.stringify(b)));});
test('CV overlap does not mistake JavaScript for Java',()=>{assert.deepEqual(career.matchSkills('JavaScript and Playwright','Java and Playwright'),{matched:['Playwright'],missing:['Java'],total:2,percent:50});assert.equal(career.matchSkills('','unrecognized skill').percent,null);});
test('Career data survives backup and legacy restore preserves career data',()=>{const s=storage();const v={...career.emptyCareer(),target:'SDET',jobs:[{id:'job-1',company:'Example',role:'QA',stage:'Applied',date:'2026-12-08',next:'',notes:''}]};assert.ok(career.validCareer(v));assert.ok(!career.validCareer({...v,jobs:[{...v.jobs[0],stage:'Invalid'}]}));s.setItem(career.careerKey,JSON.stringify(v));const b=a.createBackup(s);assert.equal(b.data[career.careerKey],JSON.stringify(v));const legacy=structuredClone(b);delete legacy.data[career.careerKey];a.restoreBackup(a.parseBackup(JSON.stringify(legacy)),s);assert.equal(s.getItem(career.careerKey),JSON.stringify(v));s.removeItem(career.careerKey);a.restoreBackup(b,s);assert.equal(s.getItem(career.careerKey),JSON.stringify(v));});
console.log(`${passed} tests passed`);
