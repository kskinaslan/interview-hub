import { randomBytes, scrypt, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
const derive=promisify(scrypt);
export const hashToken=t=>createHash('sha256').update(t).digest('hex');
export const newToken=()=>randomBytes(32).toString('hex');
export async function hashPassword(password){const salt=randomBytes(16).toString('hex');return salt+':'+(await derive(password,salt,64)).toString('hex');}
export async function verifyPassword(password,stored){try{const [salt,key]=stored.split(':');const expected=Buffer.from(key,'hex');const actual=await derive(password,salt,64);return expected.length===actual.length&&timingSafeEqual(expected,actual);}catch{return false;}}
export function validCredentials(username,password){return typeof username==='string'&&/^[a-z0-9_]{3,40}$/.test(username)&&typeof password==='string'&&password.length>=12&&password.length<=128;}
const keys=['learningModules','lessonNotes','lastVisitedLesson','questionRatings','questionBookmarks','codingPractice.v1','interviewHub.advanced.v1','interviewHub.professional.v2','interviewHub.career.v3'];
export function validSnapshot(value){if(!value||typeof value!=='object'||value.app!=='Interview Hub'||value.version!==1||typeof value.exportedAt!=='string'||!value.data||Array.isArray(value.data)||typeof value.data!=='object')return false;const entries=Object.entries(value.data);return entries.length===keys.length&&keys.every(k=>Object.hasOwn(value.data,k))&&entries.every(([k,v])=>keys.includes(k)&&(v===null||typeof v==='string'))&&JSON.stringify(value).length<=4_000_000;}
