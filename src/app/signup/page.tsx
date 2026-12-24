import type { Metadata } from "next";
import AuthLayout from "@/components/auth/AuthLayout";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up | HostOrbis - Cloud & Web Hosting",
  description:
    "Create your HostOrbis account today to get started with blazing fast BDIX web hosting, NVMe VPS servers, and WordPress cloud solutions.",
};

export default function SignUpPage() {
  return (
    <AuthLayout
      sideBadge="Instant Account Activation"
      sideTitle="Build & Scale on HostOrbis"
      sideSubtitle="Get high-performance BDIX shared hosting, dedicated compute, pure NVMe storage, and 24/7 technical support."
      imageSrc="/background/auth-bg.jpg"
    >
      <SignUpForm />
    </AuthLayout>
  );
}
