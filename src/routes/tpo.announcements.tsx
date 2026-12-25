import {createFileRoute} from '@tanstack/react-router';
import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {toast} from 'sonner';
import {resources} from '@/lib/api/resources';
import {pageHead} from '@/lib/head';
import {PageHeader,errorMessage} from '@/components/app/ui';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';
import {Button} from '@/components/ui/button';
export const Route=createFileRoute('/tpo/announcements')({head:()=>pageHead('Announcements','Send campus placement updates.'),component:Page});
function Page(){const qc=useQueryClient();const q=useQuery({queryKey:['announcements'],queryFn:resources.announcements});const m=useMutation({mutationFn:(v:{title:string;text:string})=>resources.announce(v.title,v.text),onSuccess:()=>{toast.success('Announcement posted');void qc.invalidateQueries({queryKey:['announcements']});},onError:e=>toast.error(errorMessage(e))});return <><PageHeader title="Announcements"/><form className="mb-6 max-w-2xl space-y-3 rounded-lg border bg-card p-6" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);m.mutate({title:String(f.get('title')),text:String(f.get('text'))});}}><Input required name="title" aria-label="Announcement title" placeholder="Title"/><Textarea required name="text" aria-label="Announcement message" placeholder="Message"/><Button disabled={m.isPending}>Post announcement</Button></form><div className="space-y-3">{q.data?.map(n=><div key={n.id} className="rounded-lg border bg-card p-5"><h2 className="text-xl">{n.title}</h2><p className="mt-2 text-muted-foreground">{n.text}</p></div>)}</div></>;}
