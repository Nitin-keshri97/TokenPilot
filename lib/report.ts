import {validLine,type Workload} from './workload';
import {optimize} from './engine/optimize';
import {catalog} from './pricing/catalog';
import {verifiedPolicy} from './engine/policy';
export function buildReport(input:unknown){
 if(!Array.isArray(input)||input.length<1||input.length>20)throw new Error('Invalid workloads');
 const lines=input.map((x,i)=>{if(!x||typeof x!=='object')throw new Error('Invalid workload');const {provider,model,requests,input,output,task,quality,prefix,batch}=x;const w:Workload={id:String(i+1),provider,model,requests,input,output,task,quality,prefix,batch};if(!validLine(w)||requests>1e10||input>1e7||output>1e7)throw new Error('Invalid workload');return w;});
 const r=optimize(lines,catalog,verifiedPolicy);return {createdAt:new Date().toISOString(),...r};
}
export type Report=ReturnType<typeof buildReport>;
export const validReportId=(id:string)=>/^[a-f0-9]{32}$/.test(id);
