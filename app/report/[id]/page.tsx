import Link from "next/link";
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {readReport} from '../../../lib/report-store';
import {cache} from 'react';
export const dynamic='force-dynamic';
const load=cache(readReport);
const usd=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {id}=await params;const r=await load(id);if(!r)return {title:'Report not found',robots:{index:false,follow:false}};const title=`Save ${usd(r.savings)} / month | TokenPilot`;const description='Preliminary AI cost savings estimate';const base=process.env.PUBLIC_APP_URL|| (process.env.VERCEL_URL?`https://${process.env.VERCEL_URL}`:'http://localhost:3000');const image=new URL(`/report/${id}/image`,base).href;return {title,description,robots:{index:false,follow:false},openGraph:{title,description,images:[{url:image,width:1200,height:630}]},twitter:{card:'summary_large_image',title,description,images:[image]}};}
export default async function Page({params}:Props){const r=await load((await params).id);if(!r)notFound();return <main><section className="results"><Link href="/">â—ˆ TokenPilot</Link><h1>Shared savings estimate</h1><p>Created {r.createdAt.slice(0,10)} Â· Preliminary draft pricing and provisional model suitability. Verify before migration.</p><div className="result-grid">{[['Current / month',r.baseline],['Optimized / month',r.cost],['Savings / month',r.savings],['Savings / year',r.annualSavings]].map(([label,value])=><article key={label}><span>{label}</span><strong>{usd(Number(value))}</strong></article>)}</div><h2>Workload breakdown</h2>{r.results.map((w,i)=><article className="result-line" key={w.id}><h3>Workload {i+1}</h3><p>{w.provider} / {w.model} Â· {w.kind}</p><p>{usd(w.baseline)} â†’ {usd(w.cost)}</p></article>)}<p>Hypothetical Meterline discount: {usd(r.committed)} additional monthly savings, excluded above.</p><Link className="primary" href="/#calculator">Calculate your own savings</Link></section></main>;}


