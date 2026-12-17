import {describe,it,expect} from 'vitest';
import {parseIntake} from '../lib/intake';
import {catalog} from '../lib/pricing/catalog';
const line={provider:catalog[0].provider,model:catalog[0].id,requests:100,input:200,output:50,task:'Chat',quality:'Good enough is fine',prefix:0,batch:0,inferred:['input']};
describe('intake schema',()=>{it('accepts valid data and inference markers',()=>expect(parseIntake({lines:[line]})[0].inferred).toEqual(['input']));it('rejects unknown model',()=>expect(()=>parseIntake({lines:[{...line,model:'unknown'}]})).toThrow());it('rejects string counts',()=>expect(()=>parseIntake({lines:[{...line,requests:'100'}]})).toThrow());it('rejects invalid percentages',()=>expect(()=>parseIntake({lines:[{...line,batch:101}]})).toThrow());it('rejects empty output',()=>expect(()=>parseIntake({lines:[]})).toThrow());it('rejects invalid inference markers',()=>expect(()=>parseIntake({lines:[{...line,inferred:['secret']}]})).toThrow());});
