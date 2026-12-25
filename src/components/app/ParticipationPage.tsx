import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { PageHeader,Loading,StatusBadge,errorMessage } from "./ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
export function ParticipationPage({tpo=false}:{tpo?:boolean}){
 const qc=useQueryClient();const [institution,setInstitution]=useState('');
 const key=tpo?'tpo-participation':'company-participation';
 const list=useQuery({queryKey:[key],queryFn:tpo?api.tpoParticipation:api.companyParticipation});
 const request=useMutation({mutationFn:api.requestParticipation,onSuccess:()=>{setInstitution('');toast.success('Participation requested');void qc.invalidateQueries({queryKey:[key]});},onError:e=>toast.error(errorMessage(e))});
 const decide=useMutation({mutationFn:(v:{id:number;approve:boolean})=>api.decideParticipation(v.id,v.approve),onSuccess:()=>{toast.success('Request updated');void qc.invalidateQueries({queryKey:[key]});},onError:e=>toast.error(errorMessage(e))});
 return <><PageHeader title="Campus participation" description={tpo?'Approve verified companies for your campus. Company authenticity is verified separately by Super Admin.':'Track requests to different institutions and their approval states.'}/>{!tpo&&<form className="mb-6 flex gap-3" onSubmit={e=>{e.preventDefault();request.mutate(institution.trim());}}><Input required aria-label="Institution" placeholder="Institution name" value={institution} onChange={e=>setInstitution(e.target.value)} className="max-w-md"/><Button disabled={request.isPending}>Request participation</Button></form>}{list.isPending?<Loading/>:<div className="space-y-3">{list.data?.items.map(p=><div key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-5"><div><p className="font-medium">{tpo?p.company:p.institution}</p><p className="text-sm text-muted-foreground">Requested {p.requested_at}</p></div>{tpo&&p.status==='pending'?<div className="flex gap-2"><Button size="sm" disabled={decide.isPending} onClick={()=>decide.mutate({id:p.id,approve:true})}>Approve participation</Button><Button variant="outline" size="sm" disabled={decide.isPending} onClick={()=>decide.mutate({id:p.id,approve:false})}>Reject</Button></div>:<StatusBadge status={p.status}/>}</div>)}</div>}</>;
}
