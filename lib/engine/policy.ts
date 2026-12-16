import {catalog} from '../pricing/catalog';
import {modelKey,type Policy,type Evidence,type CachePolicy} from './optimize';
const source='https://developers.openai.com/api/docs/guides/model-selection';
const evidence:Evidence[]=[];
const add=(model:string,tier:Evidence['tier'],tasks:Evidence['task'][])=>tasks.forEach(task=>evidence.push({provider:'OpenAI',model,tier,task,source}));
add('gpt-6.3-astra',3,['Code generation','Agentic/multi-step']);
add('gpt-6.2-sol',2,['Chat','Code generation','Agentic/multi-step','Summarisation']);
add('gpt-6.1-terra',2,['Summarisation']);
add('gpt-6-luna',1,['Classification/extraction']);
const cache:Record<string,CachePolicy>={};
const batch:string[]=[];
for(const m of catalog.filter(m=>m.provider==='OpenAI')){
 if(m.cacheWrite!==null)cache[modelKey(m)]={minPrefix:1024,hitRate:.5,writePrice:m.cacheWrite};
 if(m.batch)batch.push(modelKey(m));
}
export const verifiedPolicy:Policy={evidence,cache,batch,routingShare:.3};
