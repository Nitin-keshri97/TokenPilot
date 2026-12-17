import {createHash} from 'node:crypto';
import {isIP} from 'node:net';
export const MODEL='openai/gpt-oss-120b';
// Reserve $0.05 per call: 131072 input tokens at $0.33/M plus 1800 output at $0.71/M < $0.05.
export const DAILY_LIMIT=100;
export const IP_LIMIT=5;
export function clientBucket(headers:Headers,vercel:boolean){
 const ip=vercel?(headers.get('x-vercel-forwarded-for')??'').trim():'';
 return createHash('sha256').update(isIP(ip)?ip:'shared-local').digest('hex');
}
// Redis server time and atomic reservation; no refunds even on timeout or provider failure.
export const reservationScript=`local t=redis.call('TIME'); local day=math.floor(tonumber(t[1])/86400); local g=KEYS[1]..':'..day; local p=g..':'..ARGV[1]; if tonumber(redis.call('GET',g) or '0')>=tonumber(ARGV[2]) or tonumber(redis.call('GET',p) or '0')>=tonumber(ARGV[3]) then return 0 end; redis.call('INCR',g); redis.call('EXPIRE',g,172800); redis.call('INCR',p); redis.call('EXPIRE',p,172800); return 1`;
export async function reserveQuota(bucket:string,env:NodeJS.ProcessEnv=process.env,send:typeof fetch=fetch){
 const url=env.UPSTASH_REDIS_REST_URL;const token=env.UPSTASH_REDIS_REST_TOKEN;
 if(!url||!token||!url.startsWith('https://'))throw new Error('Quota unavailable');
 const response=await send(url,{method:'POST',headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',reservationScript,1,'tokenpilot:intake:v1',bucket,DAILY_LIMIT,IP_LIMIT]),signal:AbortSignal.timeout(5000),cache:'no-store'});
 if(!response.ok)throw new Error('Quota unavailable');
 const data=await response.json();if(data.result!==0&&data.result!==1)throw new Error('Quota unavailable');return data.result===1;
}
