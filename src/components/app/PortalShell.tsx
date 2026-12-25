import { Link, Outlet, useNavigate, type LinkProps } from "@tanstack/react-router";
import { useEffect, type ComponentType } from "react";
import { GraduationCap, LogOut } from "lucide-react";
import { useAuth, portalPath } from "@/lib/auth";
import type { Role } from "@/lib/api";
import { Button } from "@/components/ui/button";

export interface NavItem {
  to: NonNullable<LinkProps["to"]>;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

const roleLabel: Record<Role, string> = {
  student: "Student Portal",
  company: "Company Portal",
  tpo: "TPO Portal",
  super_admin: "Super Admin",
};

export function PortalShell({ role, nav }: { role: Role; nav: NavItem[] }) {
  const { user, ready, logout } = useAuth();
  const navigate = useNavigate();
  const allowed = user?.role === role;

  useEffect(() => {
    if (!ready) return;
    if (!user) void navigate({ to: "/login" });
    else if (user.role !== role) void navigate({ to: portalPath[user.role] });
  }, [user, ready, role, navigate]);

  if (!allowed) {
    return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Checking your access…</div>;
  }

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
        <Link to="/" className="flex items-center gap-2 px-6 py-6">
          <GraduationCap className="h-7 w-7 text-sidebar-primary" />
          <span className="font-display text-xl font-semibold">CareerBridge AI</span>
        </Link>
        <p className="px-6 pb-3 text-xs uppercase tracking-widest text-sidebar-foreground/60">{roleLabel[role]}</p>
        <nav className="flex flex-1 flex-col gap-1 px-3">
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              activeOptions={{ exact: true }}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[status=active]:bg-sidebar-accent data-[status=active]:font-medium data-[status=active]:text-sidebar-primary"
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-4">
          <p className="truncate text-sm font-medium">{user.name}</p>
          <p className="truncate text-xs text-sidebar-foreground/60">{user.email}</p>
          <Button variant="ghost" size="sm" className="mt-3 w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" onClick={() => { logout(); void navigate({ to: "/login" }); }}>
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b bg-card px-4 py-3 md:hidden">
          <span className="font-display font-semibold">CareerBridge AI</span>
          <Button size="sm" variant="outline" onClick={() => { logout(); void navigate({ to: "/login" }); }}>Sign out</Button>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b bg-card px-4 py-2 md:hidden">
          {nav.map((item) => (
            <Link key={item.label} to={item.to} activeOptions={{ exact: true }} className="whitespace-nowrap rounded-md px-3 py-1 text-sm data-[status=active]:bg-primary data-[status=active]:text-primary-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <main className="mx-auto max-w-6xl p-6 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
