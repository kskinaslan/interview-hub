import {useState} from 'react';
import type {CloudSession} from '../services/cloud';
import CareerHub from './CareerHub';
import CloudHub from './CloudHub';
import CoachHub from './CoachHub';
import LiveCoding from './LiveCoding';
export default function FullStackHub({onBack,session,onSession}:{onBack:()=>void;session:CloudSession|null;onSession:(s:CloudSession|null)=>void}){const [tab,setTab]=useState('Career');return <main className="dashboard v3-dashboard"><button onClick={onBack}>← Back to Dashboard</button><p className="eyebrow">INTERVIEW HUB · V3.0</p><h1>Career & Full-stack Lab</h1><p>Applications, interview rehearsal, live JavaScript tests and optional cloud services.</p><nav className="v3-tabs" aria-label="Career and full-stack tools">{['Career','Interview Coach','Live Coding','Cloud Account'].map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</nav>{tab==='Career'?<CareerHub/>:tab==='Interview Coach'?<CoachHub session={session}/>:tab==='Live Coding'?<LiveCoding/>:<CloudHub session={session} onSession={onSession}/>}</main>}
