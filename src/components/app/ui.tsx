import type { ComponentType, ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
      <div className="min-w-0">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, hint, icon: Icon }: { label: string; value: ReactNode; hint?: string; icon?: ComponentType<{ className?: string }> }) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        {Icon && <Icon className="h-4 w-4 text-accent" />}
      </div>
      <p className="mt-2 font-display text-3xl font-semibold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

const tone: Record<string, string> = {
  pending: "bg-warning/20 text-foreground",
  pending_approval: "bg-warning/20 text-foreground",
  applied: "bg-secondary text-secondary-foreground",
  shortlisted: "bg-chart-5/20 text-foreground",
  interview: "bg-primary/10 text-primary",
  scheduled: "bg-secondary text-secondary-foreground",
  offer: "bg-success/20 text-foreground",
  approved: "bg-success/20 text-foreground",
  accepted: "bg-success/20 text-foreground",
  active: "bg-success/20 text-foreground",
  open: "bg-success/20 text-foreground",
  done: "bg-success/20 text-foreground",
  rejected: "bg-destructive/15 text-destructive",
  declined: "bg-destructive/15 text-destructive",
  suspended: "bg-destructive/15 text-destructive",
  closed: "bg-muted text-muted-foreground",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant="outline" className={cn("border-transparent capitalize", tone[status] ?? "bg-muted")}>
      {status.replace("_", " ")}
    </Badge>
  );
}

export function MatchScore({ value }: { value: number }) {
  const deg = Math.round((value / 100) * 360);
  return (
    <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(var(--accent) ${deg}deg, var(--muted) 0deg)` }} aria-label={`Match ${value}%`}>
      <div className="grid h-9 w-9 place-items-center rounded-full bg-card text-xs font-semibold">{value}%</div>
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed p-10 text-center">
      <p className="font-medium">{title}</p>
      {children && <div className="mt-1 text-sm text-muted-foreground">{children}</div>}
    </div>
  );
}

export function Loading() {
  return <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-lg bg-muted" />)}</div>;
}

export function SkillChips({ skills, variant = "default" }: { skills: string[]; variant?: "default" | "missing" }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {skills.map((s) => (
        <span key={s} className={cn("rounded-full px-2.5 py-0.5 text-xs", variant === "missing" ? "bg-destructive/10 text-destructive" : "bg-secondary text-secondary-foreground")}>{s}</span>
      ))}
    </div>
  );
}

export function errorMessage(e: unknown) {
  return e instanceof Error ? e.message : "Something went wrong";
}
