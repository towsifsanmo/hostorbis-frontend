"use client";

import { isAxiosError } from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { Mail, Lock, User, CheckCircle2 } from "lucide-react";
import AuthHeader from "./AuthHeader";
import AuthInput from "./AuthInput";
import PasswordStrengthMeter from "./PasswordStrengthMeter";
import Button from "@/components/shared/Button";
import { postApi } from "@/lib/apiHandler";

export interface SignUpFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export default function SignUpForm() {
  const [authSuccess, setAuthSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  const watchedPassword = watch("password");

  const onSubmit = async (data: SignUpFormData) => {
    setServerError(null);

    try {
      await postApi("/register", {
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        password: data.password,
      });

      setAuthSuccess(true);
    } catch (error: unknown) {
      const responseMessage = isAxiosError<{ message?: unknown }>(error)
        ? error.response?.data?.message
        : undefined;

      setServerError(
        (typeof responseMessage === "string" && responseMessage) ||
          (error instanceof Error
            ? error.message
            : "Unable to create your account. Please try again."),
      );
    }
  };

  return (
    <div className="w-full animate-fadeIn">
      <AuthHeader
        title="Sign Up"
        
      />

      {serverError && (
        <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs sm:text-sm font-medium text-center">
          {serverError}
        </div>
      )}

      {authSuccess ? (
        <div className="py-8 text-center space-y-4 animate-fadeIn">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <h2 className="urbanist text-2xl font-bold text-foreground">
            Account Created!
          </h2>

          <p className="text-sm text-foreground-secondary leading-relaxed max-w-sm mx-auto">
            Your HostOrbis account is ready. We&apos;ve sent a verification link to your email address.
          </p>

          <Button
            href="/signin"
            variant="primary"
            size="md"
            shape="rounded"
            className="mt-4"
          >
            Continue to Sign In
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* First Name & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <AuthInput
              placeholder="First Name"
              leftIcon={<User className="w-4 h-4" />}
              autoComplete="given-name"
              required
              error={errors.firstName?.message}
              {...register("firstName", {
                required: "First name is required",
                minLength: {
                  value: 2,
                  message: "Must be at least 2 characters",
                },
              })}
            />

            <AuthInput
              placeholder="Last Name"
              leftIcon={<User className="w-4 h-4" />}
              autoComplete="family-name"
              required
              error={errors.lastName?.message}
              {...register("lastName", {
                required: "Last name is required",
                minLength: {
                  value: 2,
                  message: "Must be at least 2 characters",
                },
              })}
            />
          </div>

          {/* Email Address */}
          <AuthInput
            type="email"
            placeholder="Email Address"
            leftIcon={<Mail className="w-4 h-4" />}
            autoComplete="email"
            required
            error={errors.email?.message}
            {...register("email", {
              required: "Email address is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Please enter a valid email address",
              },
            })}
          />

          {/* Password with Strength Meter */}
          <div className="space-y-1.5">
            <AuthInput
              type="password"
              placeholder="Password"
              leftIcon={<Lock className="w-4 h-4" />}
              autoComplete="new-password"
              required
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
                validate: {
                  hasLetter: (v) =>
                    /[A-Za-z]/.test(v) || "Must contain at least one letter",
                  hasNumber: (v) =>
                    /\d/.test(v) || "Must contain at least one number",
                },
              })}
            />

            <PasswordStrengthMeter password={watchedPassword} />
          </div>

          {/* Sign Up Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            shape="rounded"
            isLoading={isSubmitting}
            className="w-full h-11 sm:h-12 text-sm sm:text-base font-semibold uppercase tracking-wider shadow-sm hover:shadow-md transition-all mt-2"
          >
            Sign Up
          </Button>

          {/* Switch Link */}
          <div className="text-center pt-2">
            <p className="text-xs sm:text-sm text-foreground-secondary">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="font-semibold text-primary hover:underline transition-colors ml-1"
              >
                Sign In!
              </Link>
            </p>
          </div>

          {/* Social Auth */}
          {/* <SocialAuthButtons dividerText="Or sign up with" /> */}
        </form>
      )}
    </div>
  );
}
