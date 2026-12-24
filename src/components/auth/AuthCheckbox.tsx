"use client";

import React, { forwardRef } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AuthCheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  error?: string;
}

export const AuthCheckbox = forwardRef<HTMLInputElement, AuthCheckboxProps>(
  ({ label, error, className, id, name, ...props }, ref) => {
    const inputId = id || name;

    return (
      <div className="w-full text-left">
        <label
          htmlFor={inputId}
          className="group flex items-start gap-2.5 cursor-pointer select-none"
        >
          <div className="relative flex items-center pt-0.5">
            <input
              ref={ref}
              id={inputId}
              name={name}
              type="checkbox"
              className="peer sr-only"
              {...props}
            />
            <span
              className={cn(
                "flex size-4.5 sm:size-5 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-200",
                "bg-background/80 dark:bg-background-secondary border-[#c7cdf4] dark:border-border",
                "group-hover:border-primary/80",
                "peer-checked:bg-primary peer-checked:border-primary",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-primary/30",
                "peer-checked:after:block peer-checked:after:h-1.5 peer-checked:after:w-2.5 peer-checked:after:rotate-[-45deg] peer-checked:after:border-b-2 peer-checked:after:border-l-2 peer-checked:after:border-white peer-checked:after:content-['']",
                error && "border-rose-500"
              )}
            />
          </div>

          <span className="text-xs sm:text-sm text-foreground-secondary group-hover:text-foreground transition-colors leading-relaxed">
            {label}
          </span>
        </label>

        {error && (
          <p
            role="alert"
            className="flex items-center gap-1.5 text-xs text-rose-500 font-medium pt-1 ml-7 animate-fadeIn"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </p>
        )}
      </div>
    );
  }
);

AuthCheckbox.displayName = "AuthCheckbox";

export default AuthCheckbox;
