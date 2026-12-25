import { Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthCard } from "./AuthCard";
import { errorMessage } from "./ui";

type Kind = "student" | "company" | "tpo";
const config: Record<Kind, { title: string; subtitle: string; fields: { name: string; label: string; type?: string }[] }> = {
  student: { title: "Student registration", subtitle: "Your placement officer verifies your account against the college roster.", fields: [
    { name: "name", label: "Full name" }, { name: "email", label: "College email", type: "email" }, { name: "roll_no", label: "Roll number" }, { name: "branch", label: "Branch" }, { name: "batch", label: "Graduation year" } ] },
  company: { title: "Company registration", subtitle: "The platform admin verifies your company before you can post jobs.", fields: [
    { name: "name", label: "Company name" }, { name: "email", label: "Work email", type: "email" }, { name: "website", label: "Website" }, { name: "registration_no", label: "Registration number (CIN/GST)" } ] },
  tpo: { title: "Placement officer registration", subtitle: "The platform admin verifies your institution before your portal opens.", fields: [
    { name: "name", label: "Full name" }, { name: "email", label: "Official email", type: "email" }, { name: "institution", label: "Institution" }, { name: "designation", label: "Designation" } ] },
};

const base = z.object({ email: z.email("Enter a valid email"), password: z.string().min(8, "Password needs at least 8 characters") });

export function RegisterForm({ kind }: { kind: Kind }) {
  const c = config[kind];
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const m = useMutation({
    mutationFn: (data: Record<string, string>) => api.register(kind, data),
    onSuccess: () => { toast.success("Registration received"); void navigate({ to: "/pending-verification" }); },
    onError: (e) => toast.error(errorMessage(e)),
  });

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data: Record<string, string> = {};
    new FormData(e.currentTarget).forEach((v, k) => { data[k] = String(v).trim(); });
    const errs: Record<string, string> = {};
    for (const f of c.fields) if (!data[f.name]) errs[f.name] = `${f.label} is required`;
    const parsed = base.safeParse(data);
    if (!parsed.success) for (const i of parsed.error.issues) { const k = String(i.path[0]); errs[k] ??= i.message; }
    setErrors(errs);
    if (Object.keys(errs).length === 0) m.mutate(data);
  }

  return (
    <AuthCard title={c.title} subtitle={c.subtitle}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        {[...c.fields, { name: "password", label: "Password", type: "password" }].map((f) => (
          <div key={f.name} className="space-y-1.5">
            <Label htmlFor={f.name}>{f.label}</Label>
            <Input id={f.name} name={f.name} type={f.type ?? "text"} aria-invalid={!!errors[f.name]} />
            {errors[f.name] && <p className="text-xs text-destructive">{errors[f.name]}</p>}
          </div>
        ))}
        <Button type="submit" className="w-full" disabled={m.isPending}>{m.isPending ? "Submitting…" : "Create account"}</Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">Already registered? <Link to="/login" className="font-medium text-primary underline">Sign in</Link></p>
    </AuthCard>
  );
}
