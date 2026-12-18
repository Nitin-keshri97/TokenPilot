import {describe,it,expect,vi} from 'vitest';
import {parseLead} from '../lib/leads';
import {storeLead} from '../lib/lead-store';
const env={NODE_ENV:'test' as const,UPSTASH_REDIS_REST_URL:'https://example.com',UPSTASH_REDIS_REST_TOKEN:'test'};
const lead=parseLead({email:'test@example.com'});
describe('lead capture',()=>{
 it('normalizes email',()=>expect(parseLead({email:' Test@Example.com '}).email).toBe('test@example.com'));
 it('rejects invalid email',()=>expect(()=>parseLead({email:'bad'})).toThrow());
 it('rejects oversized company',()=>expect(()=>parseLead({email:lead.email,company:'x'.repeat(121)})).toThrow());
 it('rejects unknown spend band',()=>expect(()=>parseLead({email:lead.email,spend:'bad'})).toThrow());
 it('rejects non-string fields',()=>expect(()=>parseLead({email:lead.email,role:123})).toThrow());
 it('stores via atomic command',async()=>{const send=vi.fn(async (...args:Parameters<typeof fetch>)=>{expect(JSON.parse(String(args[1]?.body))[0]).toBe('EVAL');return Response.json({result:1});});expect(await storeLead(lead,'bucket',env,send)).toBe(1);});
 it('handles duplicate',async()=>expect(await storeLead(lead,'bucket',env,async()=>Response.json({result:2}))).toBe(2));
 it('handles rate limit',async()=>expect(await storeLead(lead,'bucket',env,async()=>Response.json({result:0}))).toBe(0));
 it('fails closed on storage error',async()=>expect(storeLead(lead,'bucket',env,async()=>Response.json({error:'failure'}))).rejects.toThrow());
});
