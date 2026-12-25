import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Award, Send, Sparkles } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Loading, MatchScore, PageHeader, StatCard } from "@/components/app/ui";

function Page() {
  const { user } = useAuth();
  const recs = useQuery({ queryKey: ["recommendations"], queryFn: api.recommendations });
  const apps = useQuery({ queryKey: ["my-applications"], queryFn: api.myApplications });
  const offers = useQuery({ queryKey: ["my-offers"], queryFn: api.myOffers });
  return (
    <>
      <PageHeader title={`Welcome, ${user?.name ?? ""}`} description="Here is where your placement journey stands." />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Applications" value={apps.data?.total ?? "–"} icon={Send} />
        <StatCard label="Offers" value={offers.data?.total ?? "–"} icon={Award} />
        <StatCard label="Recommended jobs" value={recs.data?.total ?? "–"} icon={Sparkles} />
      </div>
      <h2 className="mb-4 mt-10 text-xl font-semibold">Recommended for you</h2>
      {recs.isPending ? <Loading /> : (
        <div className="space-y-3">
          {recs.data?.items.map((j) => (
            <Link key={j.id} to="/student/jobs" className="flex items-center gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-primary">
              <MatchScore value={j.match_score ?? 0} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{j.title}</p>
                <p className="truncate text-sm text-muted-foreground">{j.company} · {j.location} · {j.source === "external" ? "External" : "Campus"}</p>
              </div>
              <p className="shrink-0 text-sm font-medium">₹{j.ctc_lpa} LPA</p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export const Route = createFileRoute("/student/")({
  head: () => pageHead("Student Dashboard", "Recommended jobs and application status."),
  component: Page,
});
