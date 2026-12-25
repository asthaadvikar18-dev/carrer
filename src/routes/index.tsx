import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Building2, GraduationCap, ShieldCheck, Sparkles, Target, MessagesSquare, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/")({
  head: () => pageHead("Training & Placement, guided by AI", "One platform for students, companies, placement officers and administrators: AI job matching, skill gap analysis, mock interviews and campus drives."),
  component: Index,
});

const portals = [
  { icon: GraduationCap, title: "Students", text: "Build your profile, get matched to jobs, close skill gaps and practise interviews.", to: "/register/student" as const, cta: "Register as student" },
  { icon: Building2, title: "Companies", text: "Post roles, see AI-ranked applicants and issue offers to campus talent.", to: "/register/company" as const, cta: "Register a company" },
  { icon: Briefcase, title: "Placement Officers", text: "Upload rosters, verify students, run drives and track placement results.", to: "/register/tpo" as const, cta: "Register as TPO" },
];
const features = [
  { icon: Sparkles, title: "AI job recommendations", text: "Campus and external openings ranked by how well they fit each student." },
  { icon: Target, title: "Skill gap analysis", text: "See what a target role needs and what to learn next." },
  { icon: MessagesSquare, title: "Mock interviews", text: "Practise with role-specific questions and instant feedback." },
  { icon: BarChart3, title: "Placement analytics", text: "Branch, batch and company-wise results for every drive." },
  { icon: ShieldCheck, title: "Verified accounts", text: "Students, officers and companies are each verified separately." },
];

function Index() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-7 w-7 text-primary" />
          <span className="font-display text-xl font-semibold">CareerBridge AI</span>
        </div>
        <Button asChild variant="outline"><Link to="/login">Sign in</Link></Button>
      </header>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-sm uppercase tracking-[0.25em] text-accent">Training &amp; Placement Support</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-tight md:text-6xl">From campus to career, with an AI guide at every step.</h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">CareerBridge AI connects students, recruiters and placement cells on one platform, with job matching, skill gap analysis and mock interviews built in.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/register/student">Get started</Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/login">Sign in</Link></Button>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">Choose your portal</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {portals.map((p) => (
            <div key={p.title} className="flex flex-col rounded-lg border bg-card p-6">
              <p.icon className="h-8 w-8 text-accent" />
              <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.text}</p>
              <Button asChild className="mt-6"><Link to={p.to}>{p.cta}</Link></Button>
            </div>
          ))}
        </div>
      </section>
      <section className="border-t bg-secondary/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-semibold">What's inside</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <f.icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div><h3 className="font-sans font-semibold">{f.title}</h3><p className="mt-1 text-sm text-muted-foreground">{f.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted-foreground">CareerBridge AI · Hackathon 27 · PS-03</footer>
    </div>
  );
}
