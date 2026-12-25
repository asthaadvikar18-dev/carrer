import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api, type Job } from "@/lib/api";
import { EmptyState, errorMessage, Loading, MatchScore, PageHeader, SkillChips } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

function Page() {
  const [source, setSource] = useState<"campus" | "external">("campus");
  const [q, setQ] = useState("");
  const qc = useQueryClient();
  const jobs = useQuery({ queryKey: ["jobs", source], queryFn: () => api.jobs(source) });
  const apps = useQuery({ queryKey: ["my-applications"], queryFn: api.myApplications });
  const apply = useMutation({
    mutationFn: api.apply,
    onSuccess: () => { toast.success("Application sent"); void qc.invalidateQueries({ queryKey: ["my-applications"] }); },
    onError: (e) => toast.error(errorMessage(e)),
  });
  const applied = new Set(apps.data?.items.map((a) => a.job_id));
  const list = (jobs.data?.items ?? []).filter((j: Job) => `${j.title} ${j.company} ${j.skills.join(" ")}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Jobs" description="Ranked by how well each role fits your profile." />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Tabs value={source} onValueChange={(v) => setSource(v === "external" ? "external" : "campus")}>
          <TabsList><TabsTrigger value="campus">Campus jobs</TabsTrigger><TabsTrigger value="external">External jobs</TabsTrigger></TabsList>
        </Tabs>
        <Input placeholder="Search title, company or skill" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" aria-label="Search jobs" />
      </div>
      {jobs.isPending ? <Loading /> : list.length === 0 ? <EmptyState title="No jobs match your search" /> : (
        <div className="space-y-3">
          {list.map((j) => (
            <div key={j.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-lg border bg-card p-5 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
              <MatchScore value={j.match_score ?? 0} />
              <div className="min-w-0">
                <p className="font-medium">{j.title}</p>
                <p className="mb-2 text-sm text-muted-foreground">{j.company} · {j.location} · ₹{j.ctc_lpa} LPA{j.min_cgpa ? ` · CGPA ≥ ${j.min_cgpa}` : ""}</p>
                <SkillChips skills={j.skills} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                {j.source === "external" ? (
                  <Button asChild variant="outline"><a href={j.external_url} target="_blank" rel="noreferrer">Apply on site</a></Button>
                ) : applied.has(j.id) ? (
                  <Button disabled variant="secondary">Applied</Button>
                ) : (
                  <Button disabled={apply.isPending} onClick={() => apply.mutate(j.id)}>Apply</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export const Route = createFileRoute("/student/jobs")({
  head: () => pageHead("Jobs", "Campus and external jobs matched to your profile."),
  component: Page,
});
