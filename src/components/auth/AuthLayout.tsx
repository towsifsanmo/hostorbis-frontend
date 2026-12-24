import React from "react";
import Link from "next/link";
import Logo from "@/components/shared/logo";
import { ArrowLeft, ShieldCheck, Zap, Server } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthLayoutProps {
  children: React.ReactNode;
  sideBadge?: string;
  sideTitle?: string;
  sideSubtitle?: string;
  imageSrc?: string;
  className?: string;
}

export default function AuthLayout({
  children,
  sideBadge = "High-Performance Cloud Infrastructure",
  sideTitle = "Reliable, Ultra-Fast BDIX & Web Hosting",
  sideSubtitle = "Experience 99.9% guaranteed uptime, pure NVMe SSD speeds, automated security, and 24/7 technical support.",
  imageSrc = "/background/auth-bg.jpg",
  className,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-background">

      <div className="w-full lg:w-[45%] flex flex-col justify-between bg-card dark:bg-[#11101F] lg:border-r border-border shadow-md lg:shadow-2xl z-10 min-h-screen p-6 sm:p-10 md:p-12 lg:p-10 xl:p-14 2xl:p-16 overflow-y-auto">
        
        <div className="flex items-center justify-between pb-4 sm:pb-6">
          <Logo className="w-[140px] sm:w-[160px]" />

  
        </div>

     
        <div className={cn("my-auto py-6 sm:py-8 w-full max-w-[420px] mx-auto", className)}>
          {children}
        </div>

        <div className="pt-4 sm:pt-6 border-t border-border/60 text-center text-xs text-foreground-secondary/70">
          <p>
            Copyright © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-foreground">HostOrbis</span>. All Rights Reserved.
          </p>
        </div>
      </div>

  
      <div className="hidden lg:flex lg:w-[55%] relative min-h-screen bg-[#070926] overflow-hidden items-center justify-center">
   
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url('${imageSrc}')` }}
        />

  
        <div className="absolute inset-0 bg-gradient-to-t from-[#070926]/95 via-[#070926]/60 to-[#070926]/40 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070926]/85 via-transparent to-transparent" />

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />


        <div className="relative z-10 max-w-lg px-8 lg:px-12 text-center text-white space-y-4">
     

          <h2 className="urbanist text-2xl lg:text-3xl xl:text-4xl font-bold tracking-tight text-white leading-tight">
            {sideTitle}
          </h2>

          <p className="text-xs lg:text-sm text-white/75 max-w-md mx-auto leading-relaxed">
            {sideSubtitle}
          </p>

       
        </div>
      </div>
    </div>
  );
}
