import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import SignInForm from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign In | HostOrbis - Cloud & Web Hosting",
  description:
    "Sign in to your HostOrbis portal to manage your web hosting plans, domains, VPS servers, and invoices.",
};

export default function SignInPage() {
  return (
    <AuthLayout
      sideBadge="HostOrbis Cloud Portal"
      sideTitle="Welcome to HostOrbis"
      sideSubtitle="Join thousands of developers and businesses running mission-critical websites on our high-speed BDIX cloud network."
      imageSrc="/background/auth-bg.jpg"
    >
      <SignInForm />
    </AuthLayout>
  );
}
