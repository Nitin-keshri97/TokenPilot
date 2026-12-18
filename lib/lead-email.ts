import {createHash} from 'node:crypto';
export type SavingsSummary={baseline:number;cost:number};
export function parseSummary(value:unknown):SavingsSummary{
 if(!value||typeof value!=='object')throw new Error('Invalid summary');
 const {baseline,cost}=value as SavingsSummary;
 if(typeof baseline!=='number'||typeof cost!=='number'||!Number.isFinite(baseline)||!Number.isFinite(cost)||cost<0||baseline<cost||baseline>1e12)throw new Error('Invalid summary');
 return {baseline,cost};
}
export async function sendLeadEmail(email:string,summary:SavingsSummary,env:NodeJS.ProcessEnv=process.env,send:typeof fetch=fetch):Promise<'disabled'|'sent'|'failed'>{
 if(env.EMAIL_ENABLED!=='true')return 'disabled';
 if(!env.RESEND_API_KEY||!env.EMAIL_FROM)return 'failed';
 const usd=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
 const savings=summary.baseline-summary.cost;
 const text=`Your TokenPilot savings estimate\n\nCurrent monthly cost: ${usd(summary.baseline)}\nOptimized monthly cost: ${usd(summary.cost)}\nMonthly savings: ${usd(savings)}\nAnnual savings: ${usd(savings*12)}\n\nThese are preliminary calculator estimates, not guaranteed savings. Verify pricing and model suitability before migration.\n\nYou received this email because this address was submitted to TokenPilot.`;
 try{const response=await send('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json','Idempotency-Key':`tokenpilot-${createHash('sha256').update(email).digest('hex')}`},body:JSON.stringify({from:env.EMAIL_FROM,to:[email],subject:'Your TokenPilot savings estimate',text}),signal:AbortSignal.timeout(8000),cache:'no-store'});return response.ok?'sent':'failed';}catch{return 'failed';}
}
