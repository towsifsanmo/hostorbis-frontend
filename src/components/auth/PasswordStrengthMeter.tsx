"use client";

import React, { useMemo } from "react";
import { cn } from "@/lib/utils";

interface PasswordStrengthMeterProps {
  password?: string;
  className?: string;
}

export default function PasswordStrengthMeter({
  password = "",
  className,
}: PasswordStrengthMeterProps) {
  const { score, label, colorClass } = useMemo(() => {
    if (!password) {
      return { score: 0, label: "", colorClass: "" };
    }

    let currentScore = 0;

    // Checks
    if (password.length >= 8) currentScore += 1;
    if (password.length >= 12) currentScore += 0.5;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) currentScore += 1;
    if (/\d/.test(password)) currentScore += 1;
    if (/[^A-Za-z0-9]/.test(password)) currentScore += 1;

    const rounded = Math.min(4, Math.floor(currentScore));

    switch (rounded) {
      case 1:
        return { score: 1, label: "Weak", colorClass: "bg-rose-500" };
      case 2:
        return { score: 2, label: "Fair", colorClass: "bg-amber-500" };
      case 3:
        return { score: 3, label: "Good", colorClass: "bg-blue-500" };
      case 4:
        return { score: 4, label: "Strong", colorClass: "bg-emerald-500" };
      default:
        return { score: 1, label: "Too short", colorClass: "bg-rose-400" };
    }
  }, [password]);

  if (!password) return null;

  return (
    <div className={cn("w-full space-y-1.5 animate-fadeIn", className)}>
      <div className="flex items-center justify-between text-[11px] font-medium">
        <span className="text-foreground-secondary/70">Password Strength:</span>
        <span
          className={cn(
            "font-semibold",
            score <= 1 && "text-rose-500",
            score === 2 && "text-amber-500",
            score === 3 && "text-blue-500",
            score === 4 && "text-emerald-500"
          )}
        >
          {label}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className="h-1 rounded-full bg-border overflow-hidden"
          >
            <div
              className={cn(
                "h-full transition-all duration-300",
                step <= score ? colorClass : "bg-transparent"
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
