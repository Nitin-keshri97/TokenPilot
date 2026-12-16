import {validLine,type Workload} from '../workload';
import {catalog,type ModelPrice} from '../pricing/catalog';
export type Evidence = {provider:Workload['provider'];model:string;task:Workload['task'];tier:1|2|3;source:string};
export type CachePolicy = {minPrefix:number;hitRate:number;writePrice:number};
export type Policy = {evidence?:readonly Evidence[];cache?:Readonly<Record<string,CachePolicy>>;batch?:readonly string[];routingShare?:number};
export const modelKey=(m:ModelPrice)=>`${m.provider}/${m.id}`;
export function monthly(w:Workload,m:ModelPrice){return w.requests*(w.input*m.input+w.output*m.output)/1e6;}
function supported(w:Workload,m:ModelPrice){return m.maxPricedInput===null||w.input<=m.maxPricedInput;}
export function optimizeLine(w:Workload,models:readonly ModelPrice[]=catalog,p:Policy={}){
 if(!validLine(w))throw new Error('Invalid workload');
 const found=models.find(m=>m.provider===w.provider&&m.id===w.model);
 if(!found||!supported(w,found))throw new Error('Model or input pricing range unsupported');
 const current:ModelPrice=found;
 const baseline=monthly(w,current);
 const required=w.quality==='Must stay frontier'?3:w.quality==='Good enough is fine'?2:1;
 const tier=(m:ModelPrice)=>Math.max(0,...(p.evidence??[]).filter(e=>e.provider===m.provider&&e.model===m.id&&e.task===w.task&&!!e.source).map(e=>e.tier));
 const eligible=models.filter(m=>supported(w,m)&&tier(m)>=required);
 const alternatives=eligible.filter(m=>modelKey(m)!==modelKey(current)&&monthly(w,m)<baseline).map(m=>({model:m.id,provider:m.provider,cost:monthly(w,m)})).sort((a,b)=>a.cost-b.cost).slice(0,3);
 function segment(m:ModelPrice,share:number){
  const base=monthly(w,m)*share;
  const batchShare=m.batch&&p.batch?.includes(modelKey(m))?w.batch/100:0;
  const batch=Math.max(0,(base-w.requests*share*(w.input*(m.batch?.input??m.input)+w.output*(m.batch?.output??m.output))/1e6)*batchShare);
  const c=p.cache?.[modelKey(m)]; const prefix=Math.floor(w.input*w.prefix/100);
  const caching=c&&m.cachedInput!==null&&prefix>=c.minPrefix&&c.hitRate>=0&&c.hitRate<=1&&c.writePrice>=0?Math.max(0,w.requests*share*(1-batchShare)*prefix*(m.input-c.hitRate*m.cachedInput-(1-c.hitRate)*c.writePrice)/1e6):0;
  return {base,batch,caching,cost:base-batch-caching};
 }
 function scenario(m:ModelPrice,share:number,kind:'retain'|'replace'|'route'){
  const a=segment(current,1-share),b=segment(m,share);const modelSavings=baseline-a.base-b.base;
  return {kind,model:m.id,provider:m.provider,share,cost:a.cost+b.cost,downgrade:kind==='replace'?modelSavings:0,routing:kind==='route'?modelSavings:0,caching:a.caching+b.caching,batch:a.batch+b.batch};
 }
 const options=[scenario(current,0,'retain')];
 for(const m of models){if(!supported(w,m)||monthly(w,m)>=baseline)continue;if(tier(m)>=required)options.push(scenario(m,1,'replace'));const share=p.routingShare??0;if(w.quality!=='Must stay frontier'&&tier(current)>=required&&tier(m)>=1&&m.segment==='small'&&share>0&&share<1)options.push(scenario(m,share,'route'));}
 const best=options.reduce((a,b)=>b.cost<a.cost?b:a);
 return {id:w.id,baseline,...best,alternatives,savings:baseline-best.cost,annualSavings:(baseline-best.cost)*12,committed:best.cost*.2};
}
export function optimize(lines:readonly Workload[],models:readonly ModelPrice[]=catalog,p:Policy={}){
 if(!lines.length)throw new Error('Enter a workload');const results=lines.map(w=>optimizeLine(w,models,p));
 const sum=(key:'baseline'|'cost'|'savings'|'committed'|'downgrade'|'routing'|'caching'|'batch')=>results.reduce((a,b)=>a+b[key],0);
 return {results,baseline:sum('baseline'),cost:sum('cost'),savings:sum('savings'),annualSavings:sum('savings')*12,percent:sum('baseline')?sum('savings')/sum('baseline')*100:0,committed:sum('committed'),downgrade:sum('downgrade'),routing:sum('routing'),caching:sum('caching'),batch:sum('batch')};
}
