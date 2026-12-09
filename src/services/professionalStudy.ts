import { examBank } from '../data/examBank';
import type { ExamQuestion } from '../data/examBank';
export const professionalKey = 'interviewHub.professional.v2';
export const themes = ['dark','light','system'] as const;
export type Theme = typeof themes[number];
export type FlashRating = 'Again' | 'Learning' | 'Known';
export type Star = { situation:string; task:string; action:string; result:string };
export type Project = { title:string; context:string; stack:string; contribution:string; challenge:string; outcome:string };
export type ExamResult = { id:string; at:number; mode:string; ids:string[]; answers:Record<string,number>; correct:number; total:number; elapsed:number };
export type ProfessionalData = { theme:Theme; cards:Record<string,FlashRating>; stars:Record<string,Star>; projects:Project[]; exams:ExamResult[]; checklist:string[] };
export const blankStar = ():Star => ({situation:'',task:'',action:'',result:''});
export const blankProject = ():Project => ({title:'',context:'',stack:'',contribution:'',challenge:'',outcome:''});
export const emptyProfessional = ():ProfessionalData => ({theme:'dark',cards:{},stars:{},projects:[],exams:[],checklist:[]});
const record = (v:unknown): v is Record<string,unknown> => v!==null && typeof v==='object' && !Array.isArray(v);
const safeId=(id:string)=>/^[A-Za-z0-9_-]{1,80}$/.test(id)&&!['__proto__','constructor','prototype'].includes(id);
const strings=(v:unknown,keys:string[])=>record(v)&&keys.every(k=>typeof v[k]==='string'&&(v[k] as string).length<=20000);
const mapping=(v:unknown,check:(item:unknown)=>boolean)=>record(v)&&Object.entries(v).every(([id,item])=>safeId(id)&&check(item));
const int=(v:unknown,min:number,max:number)=>typeof v==='number'&&Number.isInteger(v)&&v>=min&&v<=max;
export function validProfessional(v:unknown):v is ProfessionalData {
 return record(v)&&themes.includes(v.theme as Theme)&&mapping(v.cards,x=>['Again','Learning','Known'].includes(String(x)))&&mapping(v.stars,x=>strings(x,['situation','task','action','result']))&&Array.isArray(v.projects)&&v.projects.length<=100&&v.projects.every(x=>strings(x,['title','context','stack','contribution','challenge','outcome']))&&Array.isArray(v.checklist)&&v.checklist.every(x=>typeof x==='string'&&safeId(x))&&Array.isArray(v.exams)&&v.exams.length<=100&&v.exams.every(x=>record(x)&&typeof x.id==='string'&&safeId(x.id)&&int(x.at,0,8640000000000000)&&typeof x.mode==='string'&&Array.isArray(x.ids)&&x.ids.length>0&&x.ids.length<=40&&x.ids.every(id=>typeof id==='string'&&safeId(id))&&new Set(x.ids).size===x.ids.length&&mapping(x.answers,n=>int(n,0,3))&&x.total===x.ids.length&&int(x.correct,0,x.total)&&int(x.elapsed,0,100000));
}
export function readProfessional():ProfessionalData { try { const v:unknown=JSON.parse(localStorage.getItem(professionalKey)||'null');return validProfessional(v)?v:emptyProfessional(); }catch{return emptyProfessional();} }
export function shuffled<T>(items:T[],random=Math.random):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function examSelection(mode:string,random=Math.random):ExamQuestion[]{
 if(mode==='Full exam') {const quotas=[8,6,4,11,9,2];return shuffled(quotas.flatMap((n,i)=>shuffled(examBank.filter(q=>q.chapter===i+1),random).slice(0,n)),random);}
 if(mode.startsWith('Chapter '))return shuffled(examBank.filter(q=>q.chapter===Number(mode.slice(8))),random).slice(0,10);
 return shuffled(examBank,random).slice(0,10);
}
export function gradeExam(items:ExamQuestion[],answers:Record<string,number>){const correct=items.filter(q=>answers[q.id]===q.correct).length;return {correct,total:items.length,percent:items.length?Math.round(correct/items.length*100):0,passed:items.length>0&&correct/items.length>=.65};}
export function readiness(parts:{mastered:number;topics:number;confident:number;questions:number;solved:number;coding:number;known:number;cards:number;exam:number;star:number;starTotal:number}){
 const ratio=(n:number,d:number)=>d>0?Math.min(1,Math.max(0,n/d)):0;
 return Math.round(25*ratio(parts.mastered,parts.topics)+25*ratio(parts.confident,parts.questions)+20*ratio(parts.solved,parts.coding)+10*ratio(parts.known,parts.cards)+10*ratio(parts.exam,100)+10*ratio(parts.star,parts.starTotal));
}
