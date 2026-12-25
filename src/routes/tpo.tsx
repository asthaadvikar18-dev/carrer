import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, Bell, Briefcase, Building2, CalendarDays, LayoutDashboard, Megaphone, Settings, ShieldCheck, Users } from "lucide-react";
import { PortalShell, type NavItem } from "@/components/app/PortalShell";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/tpo")({
  head: () => pageHead("TPO Portal", "CareerBridge AI TPO Portal."),
  component: Page,
});
const nav: NavItem[] = [
  { to: "/tpo", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tpo/students", label: "Student Roster", icon: Users },
  { to: "/tpo/verifications", label: "Student Verification", icon: ShieldCheck },
  { to: "/tpo/participation", label: "Company Participation", icon: Building2 },
  { to: "/tpo/drives", label: "Placement Drives", icon: CalendarDays },
  { to: "/tpo/jobs", label: "Job Approvals", icon: Briefcase },
  { to: "/tpo/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/tpo/announcements", label: "Announcements", icon: Megaphone },
  { to: "/tpo/notifications", label: "Notifications", icon: Bell },
  { to: "/tpo/settings", label: "Settings", icon: Settings },
];
function Page() { return <PortalShell role="tpo" nav={nav} />; }
