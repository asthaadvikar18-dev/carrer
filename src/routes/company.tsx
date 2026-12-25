import { createFileRoute } from "@tanstack/react-router";
import { Award, Bell, Briefcase, Building2, CalendarDays, LayoutDashboard, Settings, Users } from "lucide-react";
import { PortalShell, type NavItem } from "@/components/app/PortalShell";
import { pageHead } from "@/lib/head";
export const Route = createFileRoute("/company")({
  head: () => pageHead("Company Portal", "CareerBridge AI Company Portal."),
  component: Page,
});
const nav: NavItem[] = [
  { to: "/company", label: "Dashboard", icon: LayoutDashboard },
  { to: "/company/profile", label: "Company Profile", icon: Building2 },
  { to: "/company/jobs", label: "Jobs", icon: Briefcase },
  { to: "/company/applicants", label: "Applicants", icon: Users },
  { to: "/company/offers", label: "Offers", icon: Award },
  { to: "/company/participation", label: "Campus Participation", icon: Building2 },
  { to: "/company/drives", label: "Drives", icon: CalendarDays },
  { to: "/company/notifications", label: "Notifications", icon: Bell },
  { to: "/company/settings", label: "Settings", icon: Settings },
];
function Page() { return <PortalShell role="company" nav={nav} />; }
