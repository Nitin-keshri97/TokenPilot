import {NextResponse} from 'next/server';
import {buildReport} from '../../../lib/report';
import {saveReport} from '../../../lib/report-store';
import {clientBucket} from '../../../lib/intake-quota';
export const runtime='nodejs';
export async function POST(req:Request){let report;try{const reader=req.body?.getReader();if(!reader)throw new Error();let size=0,body='';const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>16384){await reader.cancel();return NextResponse.json({error:'Input too long'},{status:413});}body+=decoder.decode(value,{stream:true});}report=buildReport(JSON.parse(body+decoder.decode()));}catch{return NextResponse.json({error:'Invalid workloads'},{status:400});}try{const id=await saveReport(report,clientBucket(req.headers,process.env.VERCEL==='1'));return id?NextResponse.json({path:`/report/${id}`}):NextResponse.json({error:'Report limit reached'},{status:429});}catch{return NextResponse.json({error:'Report storage unavailable'},{status:503});}}
