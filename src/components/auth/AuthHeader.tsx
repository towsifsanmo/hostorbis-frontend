import React from "react";
import { cn } from "@/lib/utils";

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function AuthHeader({
  title,
  subtitle,
  className,
}: AuthHeaderProps) {
  return (
    <div className={cn("text-center mb-6 sm:mb-7", className)}>
      <h1 className="urbanist text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-1.5">
        {title}
      </h1>

      {subtitle && (
        <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
