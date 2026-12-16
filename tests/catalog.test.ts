import {describe,it,expect} from 'vitest';
import {catalog,modelsFor,findModel} from '../lib/pricing/catalog';
import {providers} from '../lib/workload';
describe('pricing catalog',()=>{
 it('covers every provider',()=>{for(const p of providers)expect(modelsFor(p).length).toBeGreaterThan(0)});
 it('has unique provider/model keys',()=>expect(new Set(catalog.map(m=>`${m.provider}/${m.id}`)).size).toBe(catalog.length));
 it('has positive base prices and source metadata',()=>{for(const m of catalog){expect(m.input).toBeGreaterThan(0);expect(m.output).toBeGreaterThan(0);expect(m.source).toMatch(/^https:/);expect(m.checked).toBe('2026-12-16')}});
 it('does not resolve a model under another provider',()=>expect(findModel('Anthropic','gpt-6-luna')).toBeUndefined());
 it('preserves unknown discounts as null',()=>expect(findModel('Mistral','mistral-small-4')?.cachedInput).toBeNull());
});
