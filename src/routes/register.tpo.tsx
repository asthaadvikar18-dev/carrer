import { createFileRoute } from "@tanstack/react-router";
import { RegisterForm } from "@/components/app/RegisterForm";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/register/tpo")({
  head: () => pageHead("Register (tpo)", "Create your CareerBridge AI tpo account."),
  component: Page,
});

function Page() {
  return <RegisterForm kind="tpo" />;
}
