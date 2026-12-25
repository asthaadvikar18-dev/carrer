import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {resources} from '@/lib/api/resources';
import {PageHeader,Loading} from './ui';
import {Button} from '@/components/ui/button';
export function NotificationsPage(){const qc=useQueryClient();const q=useQuery({queryKey:['notifications'],queryFn:resources.notifications});const m=useMutation({mutationFn:resources.readNotice,onSuccess:()=>{void qc.invalidateQueries({queryKey:['notifications']});}});return <><PageHeader title="Notifications"/>{q.isPending?<Loading/>:<div className="space-y-3">{q.data?.map(n=><div key={n.id} className="flex justify-between gap-4 rounded-lg border bg-card p-5"><div><h2 className="text-xl">{n.title}</h2><p className="text-sm text-muted-foreground">{n.text}</p></div><Button variant="outline" disabled={n.read||m.isPending} onClick={()=>m.mutate(n.id)}>{n.read?'Read':'Mark read'}</Button></div>)}</div>}</>;}
