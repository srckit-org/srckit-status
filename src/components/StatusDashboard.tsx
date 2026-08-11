import { useState } from 'react';import { Paper,Typography,Chip } from '@mui/material';import {getStatusColor } from '../utils/statusUtils';
import type { StatusService } from '../utils/statusUtils';
const STORAGE='srckit-status-services';
export default function StatusDashboard(){const[services]=useState<StatusService[]>(()=>{try{return JSON.parse(localStorage.getItem(STORAGE)||'[]');}catch{return[];}});
if(services.length===0)return<div className="p-4 max-w-3xl mx-auto"><Paper variant="outlined" className="p-8 text-center"><Typography color="text.secondary">No services configured. Add them in the <strong>Edit</strong> tab.</Typography></Paper></div>;
return(<div className="p-4 max-w-3xl mx-auto"><Typography variant="h5" sx={{fontWeight:600}} gutterBottom>Status Dashboard</Typography>
<div className="space-y-2">{services.map(s=><Paper key={s.id} variant="outlined" className="p-3 flex items-center gap-3"><Chip label={s.status.toUpperCase()} size="small" color={getStatusColor(s.status) as 'success'|'error'|'warning'|'default'}/><div><Typography variant="subtitle2">{s.name}</Typography><Typography variant="caption" className="font-mono">{s.url}</Typography></div><span className="flex-1"/><span className="text-xs text-gray-400">{s.responseTime}ms</span></Paper>)}</div></div>);}
