import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { errorMessage, PageHeader, SkillChips } from "@/components/app/ui";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MAX = 5 * 1024 * 1024;

function Page() {
  const [name, setName] = useState<string | null>(null);
  const m = useMutation({ mutationFn: api.uploadResume, onSuccess: () => toast.success("Resume uploaded"), onError: (e) => toast.error(errorMessage(e)) });
  return (
    <>
      <PageHeader title="Resume" description="Upload a PDF. Skills found in it power your job matches." />
      <div className="max-w-xl rounded-lg border bg-card p-6">
        <Label htmlFor="resume">Resume (PDF, up to 5 MB)</Label>
        <Input id="resume" type="file" accept="application/pdf" className="mt-2" disabled={m.isPending}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            if (f.type !== "application/pdf") return void toast.error("Please choose a PDF file.");
            if (f.size > MAX) return void toast.error("The file is larger than 5 MB.");
            setName(f.name);
            m.mutate(f);
          }} />
        {m.isPending && <p className="mt-4 text-sm text-muted-foreground">Reading {name}…</p>}
        {m.data && (
          <div className="mt-6">
            <p className="mb-2 text-sm font-medium">Skills found in {name}</p>
            <SkillChips skills={m.data.skills} />
          </div>
        )}
      </div>
    </>
  );
}

export const Route = createFileRoute("/student/resume")({
  head: () => pageHead("Resume", "Upload your resume and review the skills found in it."),
  component: Page,
});
