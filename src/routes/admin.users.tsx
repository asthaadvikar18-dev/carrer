import {createFileRoute} from '@tanstack/react-router';
import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {useState} from 'react';
import {toast} from 'sonner';
import {api,type User} from '@/lib/api';
import {pageHead} from '@/lib/head';
import {PageHeader,Loading,StatusBadge,errorMessage} from '@/components/app/ui';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
export const Route=createFileRoute('/admin/users')({head:()=>pageHead('Users','Manage platform user access.'),component:Page});
function Page(){const [search,setSearch]=useState('');const qc=useQueryClient();const users=useQuery({queryKey:['users'],queryFn:api.users});const m=useMutation({mutationFn:(v:{id:number;status:User['status']})=>api.setUserStatus(v.id,v.status),onSuccess:()=>{toast.success('User access updated');void qc.invalidateQueries({queryKey:['users']});},onError:e=>toast.error(errorMessage(e))});return <><PageHeader title="Users" description="Review account roles and control platform access."/><Input aria-label="Search users" placeholder="Search name or email" className="mb-5 max-w-sm" value={search} onChange={e=>setSearch(e.target.value)}/>{users.isPending?<Loading/>:<div className="space-y-3">{users.data?.items.filter(u=>`${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase())).map(u=><div key={u.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-5"><div><p className="font-medium">{u.name}</p><p className="text-sm text-muted-foreground">{u.email} · {u.role.replace('_',' ')}</p></div><div className="flex items-center gap-3"><StatusBadge status={u.status}/><Button variant="outline" size="sm" disabled={m.isPending} onClick={()=>m.mutate({id:u.id,status:u.status==='suspended'?'active':'suspended'})}>{u.status==='suspended'?'Restore access':'Suspend'}</Button></div></div>)}</div>}</>;}
