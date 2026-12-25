import { createFileRoute } from "@tanstack/react-router";
import { Bell, Building2, LayoutDashboard, ScrollText, Settings, ShieldCheck, Users } from "lucide-react";
import { PortalShell, type NavItem } from "@/components/app/PortalShell";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/admin")({
  head: () => pageHead("Super Admin", "CareerBridge AI Super Admin."),
  component: Page,
});
const nav: NavItem[] = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/verifications", label: "Verification Queues", icon: ShieldCheck },
  { to: "/admin/institutions", label: "Institutions & TPOs", icon: Building2 },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/audit", label: "Audit Logs", icon: ScrollText },
  { to: "/admin/notifications", label: "Notifications", icon: Bell },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];
function Page() { return <PortalShell role="super_admin" nav={nav} />; }
