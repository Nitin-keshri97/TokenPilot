import {createHash} from 'node:crypto';
import type {Lead} from './leads';
// Atomic daily request limit and duplicate protection. No raw IP stored.
export const leadScript=`local t=redis.call('TIME'); local day=math.floor(tonumber(t[1])/86400); local k=KEYS[1]..':'..day; if tonumber(redis.call('GET',k) or '0')>=10 then return 0 end; redis.call('INCR',k); redis.call('EXPIRE',k,172800); if redis.call('EXISTS',KEYS[2])==1 then return 2 end; redis.call('SET',KEYS[2],ARGV[1],'EX',7776000); return 1`;
export async function storeLead(lead:Lead,bucket:string,env:NodeJS.ProcessEnv=process.env,send:typeof fetch=fetch){
 const url=env.UPSTASH_REDIS_REST_URL,token=env.UPSTASH_REDIS_REST_TOKEN;
 if(!url||!token||!url.startsWith('https://'))throw new Error('Storage unavailable');
 const hash=createHash('sha256').update(lead.email).digest('hex');
 const response=await send(url,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',leadScript,2,`tokenpilot:lead:quota:${bucket}`,`tokenpilot:lead:v1:${hash}`,JSON.stringify({...lead,createdAt:new Date().toISOString()})]),signal:AbortSignal.timeout(5000),cache:'no-store'});
 if(!response.ok)throw new Error('Storage unavailable');const data=await response.json();if(![0,1,2].includes(data.result))throw new Error('Storage unavailable');return data.result as 0|1|2;
}
