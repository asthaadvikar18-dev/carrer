import {createFileRoute} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import {api} from '@/lib/api';
import {pageHead} from '@/lib/head';
import {PageHeader,Loading} from '@/components/app/ui';
export const Route=createFileRoute('/admin/audit')({head:()=>pageHead('Audit Logs','Trace sensitive platform activity.'),component:Page});
function Page(){const q=useQuery({queryKey:['audit'],queryFn:api.audit});return <><PageHeader title="Audit logs" description="Approval decisions, imports and recruitment events."/>{q.isPending?<Loading/>:<div className="space-y-3">{q.data?.items.map(a=><div key={a.id} className="rounded-lg border bg-card p-5"><p><strong>{a.actor}</strong> {a.action}</p><p className="text-sm text-muted-foreground">{a.target} · {a.at}</p></div>)}</div>}</>;}
