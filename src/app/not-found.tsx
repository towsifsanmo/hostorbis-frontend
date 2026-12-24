import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/shared/logo";
import Button from "@/components/shared/Button";
import Container from "@/components/layout/Container";
import NotFoundTracker from "@/components/shared/NotFoundTracker";
import "@/components/shared/hero-background/background-container.css";
import { Home, LifeBuoy } from "lucide-react";

export const metadata: Metadata = {
  title: "404 - Page Not Found | HostOrbis",
  description:
    "The page you are looking for does not exist or has been moved.",
};

export default function NotFound() {
  return (
    <div
      data-not-found-page="true"
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat hero-bg-container flex flex-col justify-between select-none overflow-hidden"
    >
      <NotFoundTracker />

   
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] rounded-full bg-primary/15 dark:bg-primary/20 blur-[140px] -z-10"
        aria-hidden="true"
      />


      <div className="relative z-10 w-full pt-6 sm:pt-8 md:pt-10">
        <Container className="my-0 flex items-center justify-between">
          <div className="w-[140px] sm:w-[170px] transition-transform duration-200 hover:scale-[1.02]">
            <Logo />
          </div>

          <Link
            href="/contact"
            className="text-xs sm:text-sm font-semibold text-foreground-secondary hover:text-primary transition-colors flex items-center gap-1.5"
          >
            <LifeBuoy className="size-4 text-primary" />
            <span>Support</span>
          </Link>
        </Container>
      </div>

      {/* Centered Minimal Premium Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 text-center">
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
          <div className="relative my-2 sm:my-3">
            <span className="urbanist font-black tracking-tighter text-[110px] xs:text-[130px] sm:text-[160px] md:text-[190px] leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#03063A] via-[#1355f4] to-[#1355f4]/70 dark:from-white dark:via-blue-300 dark:to-primary drop-shadow-[0_12px_35px_rgba(19,85,244,0.25)] inline-block">
              404
            </span>
          </div>

          {/* Headline */}
          <h1 className="urbanist text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3">
            Lost in the Cloud
          </h1>

          {/* Short, elegant explanation */}
          <p className="text-foreground-secondary text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto mb-8 sm:mb-9 font-normal">
            The page you are looking for doesn&apos;t exist, has been removed, or
            is temporarily offline.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-lg">
            <Button
              href="/"
              variant="primary"
              size="md"
              shape="rounded"
              leftIcon={<Home className="size-4.5" />}
              className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold shadow-md hover:shadow-lg transition-all"
            >
              Back to Home
            </Button>

            <Button
              href="/contact"
              variant="outline"
              size="md"
              shape="rounded"
              leftIcon={<LifeBuoy className="size-4.5" />}
              className="w-full sm:w-auto"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </main>

      <div className="relative z-10 w-full pb-6 sm:pb-8 pt-4">
        <Container className="my-0 text-center">
          <p className="text-xs text-[#787AA0] dark:text-foreground-secondary/70">
            <span className="text-primary font-semibold">HostOrbis</span> &copy;{" "}
            {new Date().getFullYear()} &bull; All Rights Reserved
          </p>
        </Container>
      </div>
    </div>
  );
}
