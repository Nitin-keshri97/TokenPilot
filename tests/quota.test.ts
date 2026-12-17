import {describe,it,expect,vi} from 'vitest';
import {clientBucket,reserveQuota,DAILY_LIMIT,IP_LIMIT} from '../lib/intake-quota';
const env={UPSTASH_REDIS_REST_URL:'https://example.com',UPSTASH_REDIS_REST_TOKEN:'test'};
describe('intake quota',()=>{
 it('bounds reserved spend',()=>expect(DAILY_LIMIT*0.05).toBe(5));
 it('ignores spoofed local headers',()=>expect(clientBucket(new Headers({'x-forwarded-for':'1.2.3.4'}),false)).toBe(clientBucket(new Headers(),false)));
 it('separates trusted IPs',()=>expect(clientBucket(new Headers({'x-vercel-forwarded-for':'1.2.3.4'}),true)).not.toBe(clientBucket(new Headers({'x-vercel-forwarded-for':'1.2.3.5'}),true)));
 it('fails closed without credentials',async()=>{await expect(reserveQuota('a',{NODE_ENV:'test'})).rejects.toThrow();});
 it('reserves atomically via EVAL',async()=>{const send=vi.fn(async (_url:unknown,_init:unknown)=>{void _url;void _init;return Response.json({result:1});});expect(await reserveQuota('a',{...env,NODE_ENV:'test'},send)).toBe(true);expect(JSON.parse((send.mock.calls[0][1] as RequestInit).body as string).slice(-3)).toEqual(['a',DAILY_LIMIT,IP_LIMIT]);});
 it('rejects exhausted quota',async()=>expect(await reserveQuota('a',{...env,NODE_ENV:'test'},async()=>Response.json({result:0}))).toBe(false));
 it('fails closed on Redis error',async()=>{await expect(reserveQuota('a',{...env,NODE_ENV:'test'},async()=>Response.json({error:'failure'}))).rejects.toThrow();});
});

