import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { AuthCard } from "@/components/app/AuthCard";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/pending-verification")({
  head: () => pageHead("Awaiting verification", "Your CareerBridge AI account is waiting to be verified."),
  component: Pending,
});

function Pending() {
  return (
    <AuthCard title="Your account is being verified" subtitle="You can sign in once it is approved.">
      <div className="flex gap-3 rounded-md bg-secondary p-4 text-sm">
        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
        <ul className="space-y-1 text-muted-foreground">
          <li>Students are verified by their placement officer.</li>
          <li>Placement officers and companies are verified by the platform admin.</li>
        </ul>
      </div>
      <Button asChild className="mt-6 w-full"><Link to="/login">Back to sign in</Link></Button>
    </AuthCard>
  );
}
