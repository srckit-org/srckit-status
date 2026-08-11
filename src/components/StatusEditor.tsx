import { useState } from 'react';import { TextField,Paper,Typography,Button,Chip,IconButton,MenuItem,Select,FormControl,InputLabel } from '@mui/material';import DeleteIcon from '@mui/icons-material/Delete';import AddIcon from '@mui/icons-material/Add';import {genId } from '../utils/statusUtils';
import type { StatusService } from '../utils/statusUtils';
const STORAGE='srckit-status-services';
export default function StatusEditor(){const[services,setServices]=useState<StatusService[]>(()=>{try{return JSON.parse(localStorage.getItem(STORAGE)||'[]');}catch{return[];}});
const[form,setForm]=useState({name:'',url:'',status:'unknown' as StatusService['status']});
const save=(svc:StatusService[])=>{setServices(svc);localStorage.setItem(STORAGE,JSON.stringify(svc));};
const add=()=>{if(!form.name||!form.url)return;save([...services,{...form,id:genId(),lastCheck:Date.now(),responseTime:0}]);setForm({name:'',url:'',status:'unknown'});};
const remove=(id:string)=>save(services.filter(s=>s.id!==id));
return(<div className="p-4 max-w-3xl mx-auto"><Typography variant="h5" sx={{fontWeight:600}} gutterBottom>Edit Services</Typography>
<Paper variant="outlined" className="p-3 mb-4 space-y-2"><TextField label="Service Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} size="small"/><TextField label="URL" value={form.url} onChange={e=>setForm({...form,url:e.target.value})} size="small" className="font-mono"/>
<FormControl size="small"><InputLabel>Status</InputLabel><Select value={form.status} label="Status" onChange={e=>setForm({...form,status:e.target.value as StatusService['status']})}>{(['up','down','degraded','unknown']as const).map(s=><MenuItem key={s} value={s}>{s}</MenuItem>)}</Select></FormControl>
<Button variant="contained" startIcon={<AddIcon/>} onClick={add} disabled={!form.name||!form.url}>Add Service</Button></Paper>
{services.map(s=><Paper key={s.id} variant="outlined" className="p-2 mb-1 flex items-center gap-2"><Chip label={s.status} size="small" variant="outlined"/><span className="flex-1">{s.name}</span><IconButton size="small" onClick={()=>remove(s.id)}><DeleteIcon fontSize="small"/></IconButton></Paper>)}</div>);}
