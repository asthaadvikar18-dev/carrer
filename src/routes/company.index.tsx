import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Briefcase, Award, Building2 } from "lucide-react";
import { api } from "@/lib/api";
import { pageHead } from "@/lib/head";
import { PageHeader, StatCard, StatusBadge } from "@/components/app/ui";
export const Route = createFileRoute("/company/")({ head: () => pageHead("Company Dashboard", "Your recruitment pipeline at a glance."), component: Page });
function Page() {
 const jobs = useQuery({queryKey:["company-jobs"],queryFn:api.companyJobs});
 const offers = useQuery({queryKey:["company-offers"],queryFn:api.companyOffers});
 const participation = useQuery({queryKey:["company-participation"],queryFn:api.companyParticipation});
 return <><PageHeader title="Recruitment overview" description="Connect with campus talent, from first application to offer." />
 <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Open jobs" value={jobs.data?.items.filter(j=>j.status==='open').length ?? '–'} icon={Briefcase}/><StatCard label="Offers issued" value={offers.data?.total ?? '–'} icon={Award}/><StatCard label="Campus requests" value={participation.data?.total ?? '–'} icon={Building2}/></div>
 <div className="mt-8 grid gap-6 md:grid-cols-2"><section className="rounded-lg border bg-card p-6"><h2 className="mb-4 text-xl">Your jobs</h2>{jobs.data?.items.map(j=><Link key={j.id} to="/company/jobs" className="flex justify-between border-t py-4"><span>{j.title}</span><StatusBadge status={j.status}/></Link>)}</section><section className="rounded-lg border bg-card p-6"><h2 className="mb-4 text-xl">Campus participation</h2>{participation.data?.items.map(p=><Link key={p.id} to="/company/participation" className="flex items-center justify-between gap-3 border-t py-4"><span>{p.institution}</span><StatusBadge status={p.status}/></Link>)}</section></div></>;
}
