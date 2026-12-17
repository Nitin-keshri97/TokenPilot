import {NextResponse} from 'next/server';
import {parseIntake,systemPrompt} from '../../../lib/intake';
import {MODEL,clientBucket,reserveQuota} from '../../../lib/intake-quota';
export const runtime='nodejs';
const fail=(message:string,status:number)=>NextResponse.json({error:message},{status});
export async function POST(req:Request){
 if(process.env.INTAKE_ENABLED!=='true'||!process.env.INTAKE_API_KEY||process.env.INTAKE_MODEL!==MODEL)return fail('AI intake is unavailable. Use the manual form.',503);

 try{
 const reader=req.body?.getReader(); if(!reader)return fail('Missing description.',400);
 let size=0;const decoder=new TextDecoder();let body='';
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>12000){await reader.cancel();return fail('Description too long.',413);}body+=decoder.decode(value,{stream:true});}body+=decoder.decode();
 const data=JSON.parse(body);const description=data?.description;
 if(typeof description!=='string'||description.trim().length<10||description.length>2000)return fail('Enter 10–2000 characters.',400);
 let allowed:boolean;
 try{allowed=await reserveQuota(clientBucket(req.headers,process.env.VERCEL==='1'));}catch{return fail('AI quota unavailable. Use manual input.',503);}
 if(!allowed)return fail('AI intake limit reached. Use manual input.',429);
 const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${process.env.INTAKE_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:MODEL,messages:[{role:'system',content:systemPrompt},{role:'user',content:description}],response_format:{type:'json_object'},temperature:0,max_completion_tokens:1800}),signal:AbortSignal.timeout(15000)});
 if(!response.ok)return fail('AI provider unavailable. Use manual input.',502);
 const result=await response.json();const lines=parseIntake(JSON.parse(result.choices[0].message.content));return NextResponse.json({lines});
 }catch{return fail('Could not extract a valid workload. Use the manual form.',422);}
}
