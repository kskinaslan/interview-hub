import { createBackup, parseBackup, restoreBackup } from './advancedStudy';
export type CloudSession={url:string;username:string;token:string};
export type Snapshot={revision:number;backup:unknown;updatedAt:string|null};
export function normalizeUrl(value:string){const u=new URL(value.trim());if(u.username||u.password||u.search||u.hash||u.pathname!=='/')throw Error('Enter the API origin only, e.g. http://localhost:8787');if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))throw Error('Use HTTPS for a remote API.');return u.origin;}
export async function request<T>(url:string,path:string,method='GET',data?:unknown,token?:string):Promise<T>{const res=await fetch(normalizeUrl(url)+'/api/'+path,{method,headers:{...(data!==undefined?{'Content-Type':'application/json'}:{}),...(token?{Authorization:'Bearer '+token}:{})},body:data===undefined?undefined:JSON.stringify(data),signal:AbortSignal.timeout(40000),cache:'no-store'});const value=await res.json();if(!res.ok)throw Error(value?.error||`Request failed (${res.status})`);return value as T;}
export function exportSnapshot(){return parseBackup(JSON.stringify(createBackup()));}
export function applySnapshot(value:unknown){restoreBackup(parseBackup(JSON.stringify(value)));}
