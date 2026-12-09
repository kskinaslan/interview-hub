import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { hashPassword, verifyPassword, hashToken, newToken, validCredentials, validSnapshot } from './security.mjs';
const fail=(status,message)=>Object.assign(new Error(message),{status});
async function body(req){let size=0;const parts=[];for await(const chunk of req){size+=chunk.length;if(size>4_200_000)throw fail(413,'Request too large');parts.push(chunk);}try{return JSON.parse(Buffer.concat(parts).toString());}catch{throw fail(400,'Invalid JSON');}}
export function createApi(repo,{origins=[],registration=false,coach=null}={}){
 const limits=new Map(); const dummy=hashPassword('not-a-real-user-password');
 function limit(key,max,windowMs){const now=Date.now();if(limits.size>10000){for(const [k,v] of limits)if(v.until<=now)limits.delete(k);if(limits.size>10000)throw fail(429,'Too many requests');}const entry=limits.get(key);if(!entry||entry.until<=now){limits.set(key,{n:1,until:now+windowMs});return;}if(++entry.n>max)throw fail(429,'Too many requests; try later');}
 return createServer(async(req,res)=>{
  const origin=req.headers.origin;res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('Vary','Origin');
  const send=(status,value)=>{res.statusCode=status;res.end(JSON.stringify(value));};
  try{
   if(origin&&!origins.includes(origin))throw fail(403,'Origin not allowed');if(origin){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Access-Control-Allow-Headers','Authorization, Content-Type');res.setHeader('Access-Control-Allow-Methods','GET, POST, PUT, OPTIONS');}
   if(req.method==='OPTIONS'){res.statusCode=204;res.end();return;}
   const path=new URL(req.url,'http://localhost').pathname;const route=req.method+' '+path;
   if(route==='GET /api/health'){send(200,{ok:true,registration,aiEnabled:!!coach});return;}
   if(route==='POST /api/register'||route==='POST /api/login'){
    limit('auth:'+req.socket.remoteAddress,20,15*60000);const data=await body(req);const username=typeof data?.username==='string'?data.username.trim().toLowerCase():'';const password=data?.password;
    if(!validCredentials(username,password))throw fail(400,'Username: 3–40 letters/numbers/underscores; password: 12–128 characters.');let user;
    if(route.endsWith('/register')){if(!registration)throw fail(403,'Registration is disabled');user=await repo.createUser({id:randomUUID(),username,passwordHash:await hashPassword(password)});if(!user)throw fail(409,'Username unavailable');}
    else{user=await repo.findUser(username);const valid=await verifyPassword(password,user?.passwordHash??await dummy);if(!user||!valid)throw fail(401,'Invalid credentials');}
    const token=newToken();await repo.createSession(hashToken(token),user.id,new Date(Date.now()+7*86400000));send(200,{token,username:user.username});return;
   }
   const token=req.headers.authorization?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];if(!token)throw fail(401,'Sign in required');const user=await repo.sessionUser(hashToken(token));if(!user)throw fail(401,'Session expired');limit('user:'+user.id,120,60000);
   if(route==='POST /api/logout'){await repo.deleteSession(hashToken(token));send(200,{ok:true});return;}
   if(route==='GET /api/snapshot'){send(200,await repo.getSnapshot(user.id));return;}
   if(route==='PUT /api/snapshot'){const input=await body(req);if(!Number.isInteger(input?.revision)||input.revision<0||input.revision>=2147483646||!validSnapshot(input.backup))throw fail(400,'Invalid snapshot');const result=await repo.putSnapshot(user.id,input.revision,input.backup);if(!result){send(409,{error:'Cloud data changed. Download the latest version before uploading again.'});return;}send(200,result);return;}
   if(route==='POST /api/coach'){if(!coach)throw fail(503,'AI coach is not configured');limit('coach:'+user.id,5,3600000);const x=await body(req);if(!['question','answer','reference'].every(k=>typeof x?.[k]==='string'&&x[k].length<=6000)||!x.answer.trim())throw fail(400,'Invalid answer');send(200,{feedback:await coach(x)});return;}
   throw fail(404,'Not found');
  }catch(error){if(!res.headersSent)send(error.status||500,{error:error.status?error.message:'Server error'});else res.end();if(!error.status)console.error('API request failed:',error.name);}
 });
}
