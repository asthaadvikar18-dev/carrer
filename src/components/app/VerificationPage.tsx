import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api,type VerificationType } from "@/lib/api";
import { PageHeader,Loading,StatusBadge,errorMessage,EmptyState } from "./ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
export function VerificationPage({student=false}:{student?:boolean}){
 const [type,setType]=useState<VerificationType>(student?'student':'company');const [reason,setReason]=useState<Record<number,string>>({});const qc=useQueryClient();
 const list=useQuery({queryKey:['verifications',type],queryFn:()=>api.verifications([type])});
 const decide=useMutation({mutationFn:(v:{id:number;approve:boolean})=>api.decideVerification(v.id,v.approve,reason[v.id],student?'tpo':'admin'),onSuccess:()=>{toast.success('Verification decision recorded');void qc.invalidateQueries({queryKey:['verifications']});},onError:e=>toast.error(errorMessage(e))});
 return <><PageHeader title={student?'Student verification':'Verification queues'} description={student?'Verify students using their roster match and submitted documents.':'Company authenticity and TPO institution proof are reviewed separately. Campus participation is approved by each TPO.'}/>{!student&&<div className="mb-6 flex gap-2"><Button variant={type==='company'?'default':'outline'} onClick={()=>setType('company')}>Company authenticity</Button><Button variant={type==='tpo'?'default':'outline'} onClick={()=>setType('tpo')}>TPO verification</Button></div>}
 {list.isPending?<Loading/>:!list.data?.items.length?<EmptyState title="No verification requests"/>:<div className="space-y-4">{list.data.items.map(v=><div key={v.id} className="rounded-lg border bg-card p-6"><div className="flex justify-between gap-3"><h2 className="text-xl">{v.subject_name}</h2><StatusBadge status={v.status}/></div><p className="mt-1 text-sm text-muted-foreground">{v.detail} · {v.created_at}</p><p className="mt-3 text-sm">Documents: {v.documents.length?v.documents.join(', '):'None submitted'}</p>{v.status==='pending'&&<div className="mt-4 flex flex-wrap gap-3"><Input aria-label={`Rejection reason for ${v.subject_name}`} placeholder="Reason (required to reject)" className="max-w-sm" value={reason[v.id]??''} onChange={e=>setReason(r=>({...r,[v.id]:e.target.value}))}/><Button disabled={decide.isPending} onClick={()=>decide.mutate({id:v.id,approve:true})}>Approve verification</Button><Button variant="outline" disabled={decide.isPending||!(reason[v.id]??'').trim()} onClick={()=>decide.mutate({id:v.id,approve:false})}>Reject verification</Button></div>}{v.reason&&<p className="mt-2 text-sm">Reason: {v.reason}</p>}</div>)}</div>}</>;
}
