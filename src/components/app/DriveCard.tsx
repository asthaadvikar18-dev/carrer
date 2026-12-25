import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import type { Drive } from "@/lib/api";
import { StatusBadge } from "./ui";

export function DriveCard({ drive, children }: { drive: Drive; children?: ReactNode }) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <h2 className="text-lg font-semibold">{drive.name}</h2>
      <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="h-4 w-4" />{drive.date} · {drive.registered} registered</p>
      <p className="mt-2 text-sm">{drive.eligibility}</p>
      <p className="mt-1 text-sm text-muted-foreground">{drive.companies.length ? drive.companies.join(", ") : "No companies linked yet"}</p>
      <ol className="mt-4 space-y-1.5">
        {drive.rounds.map((r) => (
          <li key={r.id} className="flex items-center justify-between text-sm"><span>{r.seq}. {r.name}</span><StatusBadge status={r.status} /></li>
        ))}
      </ol>
      {children}
    </div>
  );
}
