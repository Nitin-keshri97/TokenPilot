import {NextResponse} from 'next/server';
import {parseLead} from '../../../lib/leads';
import {storeLead} from '../../../lib/lead-store';
import {clientBucket} from '../../../lib/intake-quota';
import {parseSummary,sendLeadEmail} from '../../../lib/lead-email';
export const runtime='nodejs';
const fail=(error:string,status:number)=>NextResponse.json({error},{status});
export async function POST(req:Request){
 let lead,summary;
 try{const reader=req.body?.getReader();if(!reader)return fail('Missing input.',400);let size=0,body='';const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096){await reader.cancel();return fail('Input too long.',413);}body+=decoder.decode(value,{stream:true});}body+=decoder.decode();const input=JSON.parse(body);lead=parseLead(input);summary=parseSummary(input.summary);}catch{return fail('Enter a valid email and optional details.',400);}
 try{const result=await storeLead(lead,clientBucket(req.headers,process.env.VERCEL==='1'));if(result===0)return fail('Submission limit reached. Try again tomorrow.',429);const emailStatus=result===2?'duplicate':await sendLeadEmail(lead.email,summary);return NextResponse.json({ok:true,emailStatus});}catch{return fail('Unable to save your details. Try again later.',503);}
}
