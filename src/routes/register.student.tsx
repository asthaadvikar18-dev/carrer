import { createFileRoute } from "@tanstack/react-router";
import { RegisterForm } from "@/components/app/RegisterForm";
import { pageHead } from "@/lib/head";

export const Route = createFileRoute("/register/student")({
  head: () => pageHead("Register (student)", "Create your CareerBridge AI student account."),
  component: Page,
});

function Page() {
  return <RegisterForm kind="student" />;
}
