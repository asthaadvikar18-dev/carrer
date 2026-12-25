import { createFileRoute } from "@tanstack/react-router";
import { useMutation,useQuery,useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { pageHead } from "@/lib/head";
import { PageHeader,Loading,errorMessage } from "@/components/app/ui";
import { DriveCard } from "@/components/app/DriveCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export const Route=createFileRoute('/tpo/drives')({head:()=>pageHead('Placement Drives','Create drives and manage their interview rounds.'),component:Page});
function Page(){const qc=useQueryClient();const drives=useQuery({queryKey:['drives'],queryFn:api.drives});const refresh=()=>{void qc.invalidateQueries({queryKey:['drives']});toast.success('Drive updated');};const create=useMutation({mutationFn:api.createDrive,onSuccess:refresh,onError:e=>toast.error(errorMessage(e))});const round=useMutation({mutationFn:(v:{id:number;name:string})=>api.addRound(v.id,v.name),onSuccess:refresh,onError:e=>toast.error(errorMessage(e))});
 return <><PageHeader title="Placement drives" description="Plan campus recruitment and the rounds students progress through."/><form className="mb-8 grid gap-4 rounded-lg border bg-card p-6 sm:grid-cols-3" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);create.mutate({name:String(f.get('name')),date:String(f.get('date')),eligibility:String(f.get('eligibility'))});}}>{['name','date','eligibility'].map(n=><div key={n}><Label htmlFor={n}>{n==='name'?'Drive name':n==='date'?'Date':'Eligibility'}</Label><Input required id={n} name={n} type={n==='date'?'date':'text'}/></div>)}<Button disabled={create.isPending}>Create drive</Button></form>{drives.isPending?<Loading/>:<div className="grid gap-4 md:grid-cols-2">{drives.data?.items.map(d=><DriveCard key={d.id} drive={d}><form className="mt-4 flex gap-2" onSubmit={e=>{e.preventDefault();round.mutate({id:d.id,name:String(new FormData(e.currentTarget).get('round'))});}}><Input required name="round" aria-label={`New round for ${d.name}`} placeholder="Round name"/><Button variant="outline" disabled={round.isPending}>Add round</Button></form></DriveCard>)}</div>}</>;
}
