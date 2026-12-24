"use client";

import React, { forwardRef, useState } from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AuthInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  helperText?: string;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightElement,
      helperText,
      type = "text",
      className,
      id,
      name,
      required,
      disabled,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || name;
    const isPassword = type === "password";
    const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <div className="flex items-center justify-between">
            <label
              htmlFor={inputId}
              className="block text-xs sm:text-sm font-semibold text-foreground tracking-wide"
            >
              {label}
              {required && <span className="text-primary ml-1 font-bold">*</span>}
            </label>
          </div>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className={cn(
                "pointer-events-none absolute left-3.5 sm:left-4 text-foreground-secondary/60 transition-colors",
                error && "text-rose-500/80"
              )}
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            name={name}
            type={resolvedType}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={cn(
              "w-full h-11 sm:h-12 rounded-lg border bg-background/50 dark:bg-background/80 text-foreground text-sm sm:text-base outline-none transition-all duration-200 placeholder:text-foreground-secondary/40 shadow-[inset_0px_2px_4px_0px_rgba(153,176,244,0.12)] dark:shadow-none",
              leftIcon ? "pl-10 sm:pl-11" : "pl-3.5 sm:pl-4",
              isPassword || rightElement ? "pr-11 sm:pr-12" : "pr-3.5 sm:pr-4",
              error
                ? "border-rose-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                : "border-border hover:border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20",
              disabled && "opacity-60 cursor-not-allowed bg-background-secondary",
              className
            )}
            {...props}
          />

          {isPassword ? (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              tabIndex={-1}
              className="absolute right-3 sm:right-3.5 p-1 rounded-md text-foreground-secondary/60 hover:text-foreground hover:bg-background-secondary transition-colors focus:outline-none"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              ) : (
                <Eye className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              )}
            </button>
          ) : (
            rightElement && (
              <span className="absolute right-3 sm:right-3.5 flex items-center">
                {rightElement}
              </span>
            )
          )}
        </div>

        {error ? (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="flex items-center gap-1.5 text-xs text-rose-500 font-medium animate-fadeIn pt-0.5"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </p>
        ) : helperText ? (
          <p className="text-xs text-foreground-secondary/70 pt-0.5">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

AuthInput.displayName = "AuthInput";

export default AuthInput;
