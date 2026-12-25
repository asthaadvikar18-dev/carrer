import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { Bell, Settings, UserRound, Briefcase, CalendarDays, FileText, LayoutDashboard, MessagesSquare, Send, Target } from "lucide-react";
import { PortalShell, type NavItem } from "@/components/app/PortalShell";

const nav: NavItem[] = [
  { to: "/student/profile", label: "Profile", icon: UserRound },
  { to: "/student/notifications", label: "Notifications", icon: Bell },
  { to: "/student/settings", label: "Settings", icon: Settings },
  { to: "/student", label: "Dashboard", icon: LayoutDashboard },
  { to: "/student/resume", label: "Resume", icon: FileText },
  { to: "/student/jobs", label: "Jobs", icon: Briefcase },
  { to: "/student/applications", label: "Applications & Offers", icon: Send },
  { to: "/student/skill-gap", label: "Skill Gap", icon: Target },
  { to: "/student/interview", label: "Mock Interview", icon: MessagesSquare },
  { to: "/student/drives", label: "Placement Drives", icon: CalendarDays },
];
function Page() {
  return <PortalShell role="student" nav={nav} />;
}

export const Route = createFileRoute("/student")({
  head: () => pageHead("Student Portal", "Your jobs, applications, skills and interviews."),
  component: Page,
});
