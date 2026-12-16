import {describe,it,expect} from 'vitest';
import {catalog} from '../lib/pricing/catalog';
import {newLine} from '../lib/workload';
import {optimize} from '../lib/engine/optimize';
import {verifiedPolicy} from '../lib/engine/policy';
const w={...newLine('policy'),model:'gpt-6.3-astra',input:2048,output:500,prefix:100,batch:50,requests:100000,quality:'Must stay frontier' as const,task:'Code generation' as const};
describe('enabled policy',()=>{
 it('applies verified batch rates',()=>expect(optimize([w],catalog,verifiedPolicy).batch).toBeGreaterThan(0));
 it('applies verified cache rates',()=>expect(optimize([w],catalog,verifiedPolicy).caching).toBeGreaterThan(0));
 it('reconciles all levers',()=>{const r=optimize([w],catalog,verifiedPolicy);expect(r.savings).toBeCloseTo(r.batch+r.caching+r.routing+r.downgrade);});
 it('rejects unsupported long context',()=>expect(()=>optimize([{...w,input:272001}],catalog,verifiedPolicy)).toThrow());
 it('recommends cheaper coding model for flexible quality',()=>expect(optimize([{...w,quality:'Good enough is fine'}],catalog,verifiedPolicy).results[0].model).toBe('gpt-6.2-sol'));
});
