import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { USE_MOCK, type Role } from "@/lib/api";
import { demoUsers } from "@/lib/api/mock";
import { portalPath, useAuth } from "@/lib/auth";
import { AuthCard } from "@/components/app/AuthCard";
import { errorMessage } from "@/components/app/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/login")({
  head: () => pageHead("Sign in", "Sign in to your CareerBridge AI portal."),
  component: Login,
});

const demoLabels: Record<Role, string> = { student: "Student", company: "Company", tpo: "TPO", super_admin: "Super Admin" };

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const m = useMutation({
    mutationFn: (v: { email: string; password: string }) => login(v.email, v.password),
    onSuccess: (user) => {
      if (user.status !== "active") void navigate({ to: "/pending-verification" });
      else void navigate({ to: portalPath[user.role] });
    },
    onError: (e) => toast.error(errorMessage(e)),
  });

  return (
    <AuthCard title="Sign in" subtitle="One sign-in for every portal.">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); m.mutate({ email, password }); }}>
        <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="space-y-1.5"><Label htmlFor="password">Password</Label><Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        <Button type="submit" className="w-full" disabled={m.isPending}>{m.isPending ? "Signing in…" : "Sign in"}</Button>
      </form>
      <Link to="/forgot-password" className="mt-3 block text-sm underline">Forgot password?</Link>
      {USE_MOCK && (
        <div className="mt-6 rounded-md border border-dashed p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Demo mode — sample data</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(Object.keys(demoUsers) as Role[]).map((r) => (
              <Button key={r} type="button" variant="secondary" size="sm" disabled={m.isPending} onClick={() => m.mutate({ email: demoUsers[r].email, password: "demo" })}>
                Enter as {demoLabels[r]}
              </Button>
            ))}
          </div>
        </div>
      )}
      <p className="mt-4 text-center text-sm text-muted-foreground">New here? <Link to="/" className="font-medium text-primary underline">Choose a portal to register</Link></p>
    </AuthCard>
  );
}
