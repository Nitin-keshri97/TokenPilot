import {NextResponse} from 'next/server';
import {parseIntake,systemPrompt} from '../../../lib/intake';
export const runtime='nodejs';
// Single-instance development guard; production requires shared atomic quota and trusted proxy.
const hits=new Map<string,{day:string;count:number}>();
let day='', count=0;
const fail=(message:string,status:number)=>NextResponse.json({error:message},{status});
export async function POST(req:Request){
 if(process.env.INTAKE_ENABLED!=='true'||!process.env.INTAKE_API_KEY||!process.env.INTAKE_MODEL)return fail('AI intake is unavailable. Use the manual form.',503);
 if(process.env.NODE_ENV==='production')return fail('AI intake requires a shared production quota before activation. Use the manual form.',503);
 try{
 const reader=req.body?.getReader(); if(!reader)return fail('Missing description.',400);
 let size=0;const decoder=new TextDecoder();let body='';
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>12000){await reader.cancel();return fail('Description too long.',413);}body+=decoder.decode(value,{stream:true});}body+=decoder.decode();
 const data=JSON.parse(body);const description=data?.description;
 if(typeof description!=='string'||description.trim().length<10||description.length>2000)return fail('Enter 10–2000 characters.',400);
 const today=new Date().toISOString().slice(0,10);if(day!==today){day=today;count=0;hits.clear();}
 const ip=(req.headers.get('x-forwarded-for')??'local').split(',')[0].trim();const previous=hits.get(ip)?.count??0;
 if(count>=20||previous>=5)return fail('AI intake limit reached. Use manual input.',429);
 count++;hits.set(ip,{day,count:previous+1});
 const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${process.env.INTAKE_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.INTAKE_MODEL,messages:[{role:'system',content:systemPrompt},{role:'user',content:description}],response_format:{type:'json_object'},temperature:0,max_completion_tokens:1800}),signal:AbortSignal.timeout(15000)});
 if(!response.ok)return fail('AI provider unavailable. Use manual input.',502);
 const result=await response.json();const lines=parseIntake(JSON.parse(result.choices[0].message.content));return NextResponse.json({lines});
 }catch{return fail('Could not extract a valid workload. Use the manual form.',422);}
}
