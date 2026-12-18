import {describe,it,expect,vi} from 'vitest';
import {parseSummary,sendLeadEmail} from '../lib/lead-email';
const summary={baseline:100,cost:60};
const env={NODE_ENV:'test',EMAIL_ENABLED:'true',RESEND_API_KEY:'test',EMAIL_FROM:'TokenPilot <onboarding@resend.dev>'} as const;
describe('lead email',()=>{
 it('validates summary',()=>{expect(parseSummary(summary)).toEqual(summary);expect(()=>parseSummary({baseline:1,cost:2})).toThrow();expect(()=>parseSummary({baseline:Infinity,cost:0})).toThrow();});
 it('does not call provider when disabled',async()=>{const send=vi.fn();expect(await sendLeadEmail('test@example.com',summary,{NODE_ENV:'test'},send)).toBe('disabled');expect(send).not.toHaveBeenCalled();});
 it('sends fixed template and idempotency key',async()=>{const send=vi.fn<typeof fetch>().mockResolvedValue(new Response('{}'));expect(await sendLeadEmail('test@example.com',summary,env,send)).toBe('sent');const init=send.mock.calls[0][1]!;expect(JSON.parse(String(init.body)).text).toContain('$480.00');expect(new Headers(init.headers).get('Idempotency-Key')).toMatch(/^tokenpilot-/);});
 it('handles provider rejection',async()=>{const send=vi.fn<typeof fetch>().mockResolvedValue(new Response('{}',{status:403}));expect(await sendLeadEmail('test@example.com',summary,env,send)).toBe('failed');});
 it('handles network failure',async()=>{const send=vi.fn<typeof fetch>().mockRejectedValue(new Error('offline'));expect(await sendLeadEmail('test@example.com',summary,env,send)).toBe('failed');});
});
