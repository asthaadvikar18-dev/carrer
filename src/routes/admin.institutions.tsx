import {createFileRoute} from '@tanstack/react-router';
import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {toast} from 'sonner';
import {resources} from '@/lib/api/resources';
import {pageHead} from '@/lib/head';
import {PageHeader,StatusBadge,errorMessage} from '@/components/app/ui';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
export const Route=createFileRoute('/admin/institutions')({head:()=>pageHead('Institutions & TPOs','Manage institutions and placement officer associations.'),component:Page});
function Page(){const qc=useQueryClient();const q=useQuery({queryKey:['institutions'],queryFn:resources.institutions});const m=useMutation({mutationFn:(v:{name:string;tpo:string})=>resources.addInstitution(v.name,v.tpo),onSuccess:()=>{toast.success('Institution added for verification');void qc.invalidateQueries({queryKey:['institutions']});},onError:e=>toast.error(errorMessage(e))});return <><PageHeader title="Institutions & TPOs"/><form className="mb-6 flex flex-wrap gap-3" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);m.mutate({name:String(f.get('name')),tpo:String(f.get('tpo'))});}}><Input required name="name" aria-label="Institution name" placeholder="Institution name" className="max-w-sm"/><Input required name="tpo" aria-label="TPO name" placeholder="Placement officer" className="max-w-sm"/><Button disabled={m.isPending}>Add institution</Button></form><div className="space-y-3">{q.data?.map(i=><div key={i.id} className="flex justify-between gap-3 rounded-lg border bg-card p-5"><div><h2 className="text-xl">{i.name}</h2><p className="text-sm text-muted-foreground">{i.tpo}</p></div><StatusBadge status={i.status}/></div>)}</div></>;}
