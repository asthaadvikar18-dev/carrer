import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api, type Stage } from "@/lib/api";
import { EmptyState, errorMessage, Loading, PageHeader, StatusBadge } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps: Stage[] = ["applied", "shortlisted", "interview", "offer"];

function Page() {
  const qc = useQueryClient();
  const apps = useQuery({ queryKey: ["my-applications"], queryFn: api.myApplications });
  const offers = useQuery({ queryKey: ["my-offers"], queryFn: api.myOffers });
  const respond = useMutation({
    mutationFn: (v: { id: number; action: "accept" | "decline" }) => api.respondOffer(v.id, v.action),
    onSuccess: (_d, v) => { toast.success(v.action === "accept" ? "Offer accepted" : "Offer declined"); void qc.invalidateQueries({ queryKey: ["my-offers"] }); },
    onError: (e) => toast.error(errorMessage(e)),
  });
  return (
    <>
      <PageHeader title="Applications & Offers" />
      <h2 className="mb-4 text-xl font-semibold">Offers</h2>
      {offers.isPending ? <Loading /> : offers.data?.items.length === 0 ? <EmptyState title="No offers yet" /> : (
        <div className="space-y-3">
          {offers.data?.items.map((o) => (
            <div key={o.id} className="flex flex-wrap items-center gap-4 rounded-lg border bg-card p-5">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{o.job_title} · {o.company}</p>
                <p className="text-sm text-muted-foreground">₹{o.ctc_lpa} LPA · issued {o.issued_at}</p>
              </div>
              {o.status === "pending" ? (
                <div className="flex gap-2">
                  <Button disabled={respond.isPending} onClick={() => respond.mutate({ id: o.id, action: "accept" })}>Accept</Button>
                  <Button variant="outline" disabled={respond.isPending} onClick={() => respond.mutate({ id: o.id, action: "decline" })}>Decline</Button>
                </div>
              ) : <StatusBadge status={o.status} />}
            </div>
          ))}
        </div>
      )}
      <h2 className="mb-4 mt-10 text-xl font-semibold">Applications</h2>
      {apps.isPending ? <Loading /> : apps.data?.items.length === 0 ? <EmptyState title="You have not applied to any jobs yet" /> : (
        <div className="space-y-3">
          {apps.data?.items.map((a) => {
            const idx = steps.indexOf(a.stage);
            return (
              <div key={a.id} className="rounded-lg border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">{a.job_title} · {a.company}</p>
                  <StatusBadge status={a.stage} />
                </div>
                <div className="mt-4 flex gap-2">
                  {steps.map((s, i) => (
                    <div key={s} className="flex-1">
                      <div className={cn("h-1.5 rounded-full", a.stage === "rejected" ? "bg-destructive/30" : i <= idx ? "bg-accent" : "bg-muted")} />
                      <p className="mt-1 text-xs capitalize text-muted-foreground">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export const Route = createFileRoute("/student/applications")({
  head: () => pageHead("Applications & Offers", "Track your applications and respond to offers."),
  component: Page,
});
