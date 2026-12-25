import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { pageHead } from "@/lib/head";
import { PageHeader, Loading, StatusBadge, errorMessage, SkillChips } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
export const Route = createFileRoute("/company/jobs")({head:()=>pageHead("Company Jobs","Manage and post campus opportunities."),component:Page});
function Page(){
 const qc=useQueryClient();const [open,setOpen]=useState(false);
 const jobs=useQuery({queryKey:["company-jobs"],queryFn:api.companyJobs});
 const m=useMutation({mutationFn:api.createJob,onSuccess:()=>{toast.success("Job submitted for campus approval");setOpen(false);void qc.invalidateQueries({queryKey:["company-jobs"]});},onError:e=>toast.error(errorMessage(e))});
 return <><PageHeader title="Your jobs" description="Campus jobs need TPO approval before students can apply." action={<Button onClick={()=>setOpen(!open)}>Post a job</Button>}/>
 {open&&<form className="mb-6 grid gap-4 rounded-lg border bg-card p-6 sm:grid-cols-2" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);m.mutate({title:String(f.get('title')),location:String(f.get('location')),ctc_lpa:Number(f.get('ctc')),min_cgpa:Number(f.get('cgpa')),skills:String(f.get('skills')).split(',').map(s=>s.trim()).filter(Boolean),branches:String(f.get('branches')).split(',').map(s=>s.trim()).filter(Boolean)});}}>
 {['title','location','ctc','cgpa','skills','branches'].map((n,i)=><div key={n}><Label htmlFor={n}>{['Job title','Location','CTC (LPA)','Minimum CGPA','Skills (comma separated)','Branches (comma separated)'][i]}</Label><Input id={n} name={n} required type={n==='ctc'||n==='cgpa'?'number':'text'} {...(n==='ctc'||n==='cgpa'?{min:0,step:0.1,...(n==='cgpa'?{max:10}:{})}:{})}/></div>)}<Button disabled={m.isPending} type="submit">Submit job</Button></form>}
 {jobs.isPending?<Loading/>:<div className="space-y-4">{jobs.data?.items.map(j=><div key={j.id} className="rounded-lg border bg-card p-5"><div className="flex justify-between"><h2 className="text-xl">{j.title}</h2><StatusBadge status={j.status}/></div><p className="my-2 text-sm text-muted-foreground">{j.location} · ₹{j.ctc_lpa} LPA · CGPA ≥ {j.min_cgpa}</p><SkillChips skills={j.skills}/></div>)}</div>}</>;
}
