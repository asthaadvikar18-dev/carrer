import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { errorMessage, PageHeader, SkillChips } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const roles = ["Software Engineer", "Data Analyst", "ML Engineer"];

function Page() {
  const [role, setRole] = useState("Software Engineer");
  const m = useMutation({ mutationFn: api.skillGap, onError: (e) => toast.error(errorMessage(e)) });
  return (
    <>
      <PageHeader title="Skill Gap Analysis" description="Pick a target role to see what you already have and what to learn next." />
      <div className="flex flex-wrap gap-3">
        <Select value={role} onValueChange={setRole}>
          <SelectTrigger className="w-60" aria-label="Target role"><SelectValue /></SelectTrigger>
          <SelectContent>{roles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
        </Select>
        <Button disabled={m.isPending} onClick={() => m.mutate(role)}>{m.isPending ? "Analysing…" : "Analyse"}</Button>
      </div>
      {m.data && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-card p-6 md:col-span-2">
            <p className="text-sm text-muted-foreground">Readiness for {m.data.target_role}</p>
            <p className="font-display text-4xl font-semibold">{m.data.readiness}%</p>
            <Progress value={m.data.readiness} className="mt-3" />
          </div>
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-3 text-lg font-semibold">Skills you have</h2>
            <SkillChips skills={m.data.have} />
          </div>
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-3 text-lg font-semibold">Skills to build</h2>
            <ul className="space-y-3">
              {m.data.missing.map((x) => (
                <li key={x.skill}><SkillChips skills={[x.skill]} variant="missing" /><p className="mt-1 text-sm text-muted-foreground">{x.resource}</p></li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export const Route = createFileRoute("/student/skill-gap")({
  head: () => pageHead("Skill Gap", "Compare your skills with a target role."),
  component: Page,
});
