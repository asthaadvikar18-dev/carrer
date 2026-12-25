import { createFileRoute } from "@tanstack/react-router";
import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api, type Stage } from "@/lib/api";
import { pageHead } from "@/lib/head";
import { PageHeader,Loading,StatusBadge,errorMessage,EmptyState } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
export const Route=createFileRoute("/company/applicants")({head:()=>pageHead("Applicants","Review ranked applicants and manage stages."),component:Page});
function Page(){
 const [job,setJob]=useState(1);const [q,setQ]=useState('');const [selected,setSelected]=useState<number[]>([]);const qc=useQueryClient();
 const jobs=useQuery({queryKey:['company-jobs'],queryFn:api.companyJobs});
 const applicants=useQuery({queryKey:['applicants',job],queryFn:()=>api.applicants(job)});
 const stage=useMutation({mutationFn:(s:Stage)=>api.setStage(selected,s),onSuccess:()=>{setSelected([]);toast.success('Applicant stages updated');void qc.invalidateQueries({queryKey:['applicants']});},onError:e=>toast.error(errorMessage(e))});
 const offer=useMutation({mutationFn:(id:number)=>api.issueOffer(id,12),onSuccess:()=>{toast.success('Offer issued');void qc.invalidateQueries({queryKey:['applicants']});void qc.invalidateQueries({queryKey:['company-offers']});},onError:e=>toast.error(errorMessage(e))});
 const list=applicants.data?.items.filter(a=>`${a.student_name} ${a.branch}`.toLowerCase().includes(q.toLowerCase())) ?? [];
 return <><PageHeader title="Applicants" description="AI match scores support your review; hiring decisions remain yours."/>
 <div className="mb-5 flex flex-wrap gap-3"><select aria-label="Job" className="rounded-md border bg-card px-3 py-2" value={job} onChange={e=>{setJob(Number(e.target.value));setSelected([]);}}>{jobs.data?.items.map(j=><option key={j.id} value={j.id}>{j.title}</option>)}</select><Input aria-label="Search applicants" placeholder="Search name or branch" className="max-w-xs" value={q} onChange={e=>setQ(e.target.value)}/><Button disabled={!selected.length||stage.isPending} onClick={()=>stage.mutate('shortlisted')}>Shortlist selected</Button><Button variant="outline" disabled={!selected.length||stage.isPending} onClick={()=>stage.mutate('rejected')}>Reject selected</Button></div>
 {applicants.isPending?<Loading/>:!list.length?<EmptyState title="No applicants found"/>:<div className="overflow-x-auto rounded-lg border bg-card"><table className="w-full text-left text-sm"><thead className="bg-muted"><tr>{['Select','Student','Branch / CGPA','Match','Stage','Action'].map(h=><th className="p-4" key={h}>{h}</th>)}</tr></thead><tbody>{list.map(a=><tr key={a.id} className="border-t"><td className="p-4"><input type="checkbox" aria-label={`Select ${a.student_name}`} checked={selected.includes(a.id)} onChange={e=>setSelected(s=>e.target.checked?[...s,a.id]:s.filter(id=>id!==a.id))}/></td><td className="p-4 font-medium">{a.student_name}</td><td className="p-4">{a.branch} · {a.cgpa}</td><td className="p-4">{a.match_score}%</td><td className="p-4"><StatusBadge status={a.stage}/></td><td className="p-4"><Button size="sm" variant="outline" disabled={offer.isPending||a.stage==='offer'||a.stage==='rejected'} onClick={()=>offer.mutate(a.id)}>Issue offer</Button></td></tr>)}</tbody></table></div>}</>;
}
