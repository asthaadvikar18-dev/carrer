import { createFileRoute } from "@tanstack/react-router";
import { RegisterForm } from "@/components/app/RegisterForm";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/register/company")({
  head: () => pageHead("Register (company)", "Create your CareerBridge AI company account."),
  component: Page,
});

function Page() {
  return <RegisterForm kind="company" />;
}
