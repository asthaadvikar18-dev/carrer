import { createFileRoute } from "@tanstack/react-router";
import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { pageHead } from "@/lib/head";
import { PageHeader,Loading,EmptyState,errorMessage } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
export const Route=createFileRoute('/tpo/jobs')({head:()=>pageHead('Job Approvals','Review campus job postings.'),component:Page});
function Page(){const qc=useQueryClient();const q=useQuery({queryKey:['pending-jobs'],queryFn:api.pendingJobs});const m=useMutation({mutationFn:api.approveJob,onSuccess:()=>{toast.success('Job approved');void qc.invalidateQueries({queryKey:['pending-jobs']});},onError:e=>toast.error(errorMessage(e))});return <><PageHeader title="Job approvals" description="Review company job postings before they appear to students."/>{q.isPending?<Loading/>:!q.data?.items.length?<EmptyState title="No jobs awaiting approval"/>:<div className="space-y-3">{q.data.items.map(j=><div key={j.id} className="flex justify-between gap-4 rounded-lg border bg-card p-5"><div><h2 className="text-xl">{j.title}</h2><p className="text-sm text-muted-foreground">{j.company} · ₹{j.ctc_lpa} LPA · {j.location}</p></div><Button disabled={m.isPending} onClick={()=>m.mutate(j.id)}>Approve job</Button></div>)}</div>}</>;}
