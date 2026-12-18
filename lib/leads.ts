export const spendBands=['under-50','50-999','1000-9999','10000-plus'] as const;
export function parseLead(value:unknown){
 if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid lead');
 const v=value as Record<string,unknown>;
 function field(key:string,max:number){const x=v[key]??'';if(typeof x!=='string'||x.length>max||/[\x00-\x1f\x7f]/.test(x))throw new Error('Invalid field');return x.trim();}
 const email=field('email',254).toLowerCase(),company=field('company',120),role=field('role',120),spend=field('spend',30);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)|| (spend&&!spendBands.some(b=>b===spend)))throw new Error('Invalid email or spend band');
 return {email,company,role,spend};
}
export type Lead=ReturnType<typeof parseLead>;
