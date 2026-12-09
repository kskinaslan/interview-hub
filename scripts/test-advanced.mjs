// Run from the project root: node scripts/test-advanced.mjs
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/services/advancedStudy.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText;
const a = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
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
console.log(`${passed} tests passed`);
