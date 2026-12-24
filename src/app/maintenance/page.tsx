import type { Metadata } from "next";
import Logo from "@/components/shared/logo";
import Container from "@/components/layout/Container";
import "@/components/shared/hero-background/background-container.css";
import {
  Clock,
  Mail,
  PhoneCall,
  ServerCog,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Scheduled Maintenance | HostOrbis",
  description:
    "HostOrbis is currently undergoing scheduled maintenance to improve performance and reliability. We will be back shortly.",
  robots: {
    index: false,
    follow: false,
  },
};

const statusHighlights = [
  {
    icon: Clock,
    label: "Estimated Downtime",
    value: "Back Shortly",
  },
  {
    icon: ShieldCheck,
    label: "Data & Hosting",
    value: "100% Safe & Intact",
  },
  {
    icon: Sparkles,
    label: "Upgrade Type",
    value: "Performance & Security",
  },
];

export default function MaintenancePage() {
  return (
    <div className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat hero-bg-container flex flex-col justify-between select-none overflow-hidden">
      {/* Ambient Background Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] sm:h-[540px] sm:w-[540px] rounded-full bg-primary/15 dark:bg-primary/20 blur-[140px] -z-10"
        aria-hidden="true"
      />

      {/* Top Bar */}
      <header className="relative z-10 w-full pt-6 sm:pt-8 md:pt-10">
        <Container className="my-0 flex items-center justify-between gap-4">
          <div className="w-[140px] sm:w-[170px] transition-transform duration-200 hover:scale-[1.02]">
            <Logo />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-primary dark:text-blue-300">
           
            <span>Maintenance Mode</span>
          </div>
        </Container>
      </header>

      {/* Centered Maintenance Hero */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-10 text-center">
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
          {/* Icon Badge */}
          <div className="relative mb-6 sm:mb-8">
            <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-3xl border border-primary/25 bg-white/80 dark:bg-[#0C0C20]/80 backdrop-blur-md shadow-[0_16px_45px_rgba(19,85,244,0.18)]">
              <ServerCog className="size-10 sm:size-12 text-primary animate-[spin_10s_linear_infinite]" />
            </div>
          </div>

          {/* Headline */}
          <h1 className="urbanist text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#03063A] via-[#1355f4] to-[#1355f4]/80 dark:from-white dark:via-blue-200 dark:to-primary mb-4">
            We&apos;ll Be Back Soon
          </h1>

          {/* Description */}
          <p className="text-foreground-secondary text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10">
            We&apos;re currently performing scheduled maintenance and system
            upgrades to deliver faster, more reliable hosting. All your websites
            and data remain completely safe.
          </p>

          {/* Status Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-2xl mb-8 sm:mb-10">
            {statusHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-white/75 dark:bg-[#0C0C20]/75 backdrop-blur-md px-4 py-3.5 text-left shadow-xs"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-medium text-foreground-secondary">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-foreground truncate">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Direct Support Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-lg">
            <a
              href="tel:+8809638210977"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-primary/90 hover:shadow-lg transition-all"
            >
              <PhoneCall className="size-4" />
              <span>Call Support: +88 09638210977</span>
            </a>

            <a
              href="mailto:support@hostorbis.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 bg-white/70 dark:bg-[#0C0C20]/70 px-6 py-3 text-sm font-semibold text-primary dark:text-foreground-secondary hover:bg-primary/10 transition-all"
            >
              <Mail className="size-4" />
              <span>Email Support</span>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full pb-6 sm:pb-8 pt-4">
        <Container className="my-0 text-center">
          <p className="text-xs text-[#787AA0] dark:text-foreground-secondary/70">
            <span className="text-primary font-semibold">HostOrbis</span> &copy;{" "}
            {new Date().getFullYear()} &bull; Thank you for your patience
          </p>
        </Container>
      </footer>
    </div>
  );
}
