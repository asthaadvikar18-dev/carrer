import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { errorMessage, PageHeader } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function Page() {
  const [role, setRole] = useState("Software Engineer");
  const [answers, setAnswers] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const start = useMutation({ mutationFn: api.startInterview, onSuccess: () => { setAnswers([]); setStep(0); finish.reset(); }, onError: (e) => toast.error(errorMessage(e)) });
  const finish = useMutation({ mutationFn: (a: string[]) => api.finishInterview(a, start.data?.id), onError: (e) => toast.error(errorMessage(e)) });
  const questions = start.data?.questions ?? [];
  const q = questions[step];
  const last = step === questions.length - 1;

  return (
    <>
      <PageHeader title="Mock Interview" description="Answer a short set of questions and get feedback right away." />
      {!start.data && (
        <div className="max-w-md space-y-4 rounded-lg border bg-card p-6">
          <div className="space-y-1.5"><Label htmlFor="role">Role you are preparing for</Label><Input id="role" value={role} onChange={(e) => setRole(e.target.value)} /></div>
          <Button disabled={start.isPending || !role.trim()} onClick={() => start.mutate(role.trim())}>{start.isPending ? "Preparing…" : "Start interview"}</Button>
        </div>
      )}
      {q && !finish.data && (
        <div className="max-w-2xl rounded-lg border bg-card p-6">
          <p className="text-sm text-muted-foreground">Question {step + 1} of {questions.length}</p>
          <p className="mt-2 font-display text-xl">{q.text}</p>
          <Textarea aria-label="Your answer" className="mt-4 min-h-32" value={answers[step] ?? ""} onChange={(e) => setAnswers((a) => { const n = [...a]; n[step] = e.target.value; return n; })} />
          <div className="mt-4 flex justify-end">
            <Button disabled={!(answers[step] ?? "").trim() || finish.isPending} onClick={() => (last ? finish.mutate(answers) : setStep(step + 1))}>
              {last ? (finish.isPending ? "Scoring…" : "Finish") : "Next question"}
            </Button>
          </div>
        </div>
      )}
      {finish.data && (
        <div className="max-w-2xl space-y-4 rounded-lg border bg-card p-6">
          <p className="text-sm text-muted-foreground">Your score</p>
          <p className="font-display text-5xl font-semibold">{finish.data.score}<span className="text-xl text-muted-foreground">/100</span></p>
          <div><h2 className="text-lg font-semibold">Strengths</h2><ul className="list-disc pl-5 text-sm">{finish.data.strengths.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <div><h2 className="text-lg font-semibold">To improve</h2><ul className="list-disc pl-5 text-sm">{finish.data.improvements.map((s) => <li key={s}>{s}</li>)}</ul></div>
          <Button variant="outline" onClick={() => { start.reset(); finish.reset(); }}>Start another</Button>
        </div>
      )}
    </>
  );
}

export const Route = createFileRoute("/student/interview")({
  head: () => pageHead("Mock Interview", "Practise interview questions and get feedback."),
  component: Page,
});
