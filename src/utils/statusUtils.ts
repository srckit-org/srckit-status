export interface StatusService { id:string;name:string;url:string;status:'up'|'down'|'degraded'|'unknown';lastCheck:number;responseTime:number; }
export function genId():string{return Math.random().toString(36).slice(2,8);}
export function getStatusColor(s:string):string{const m:Record<string,string>={up:'success',down:'error',degraded:'warning',unknown:'default'};return m[s]||'default';}
