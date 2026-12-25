import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { DriveCard } from "@/components/app/DriveCard";
import { Loading, PageHeader } from "@/components/app/ui";

function Page() {
  const drives = useQuery({ queryKey: ["drives"], queryFn: api.drives });
  return (
    <>
      <PageHeader title="Placement Drives" description="Upcoming drives at your campus and their rounds." />
      {drives.isPending ? <Loading /> : <div className="grid gap-4 md:grid-cols-2">{drives.data?.items.map((d) => <DriveCard key={d.id} drive={d} />)}</div>}
    </>
  );
}

export const Route = createFileRoute("/company/drives")({
  head: () => pageHead("Placement Drives", "Upcoming campus placement drives."),
  component: Page,
});
