"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { Mail, Lock, CheckCircle2 } from "lucide-react";
import AuthHeader from "./AuthHeader";
import AuthInput from "./AuthInput";
import AuthCheckbox from "./AuthCheckbox";
import SocialAuthButtons from "./SocialAuthButtons";
import ForgotPasswordModal from "./ForgotPasswordModal";
import Button from "@/components/shared/Button";
import { postApi } from "@/lib/apiHandler";

export interface SignInFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export default function SignInForm() {
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
    mode: "onBlur",
  });

  const onSubmit = async (data: SignInFormData) => {
    setServerError(null);

    try {
      await postApi("/login", {
        email: data.email,
        password: data.password,
      });

      setAuthSuccess(true);
      console.log("Sign In submitted:", { email: data.email, rememberMe: data.rememberMe });
    } catch (error: any) {
      setServerError("Something Went Wrong");
    }
  };

  return (
    <>
      <div className="w-full animate-fadeIn">
        <AuthHeader
          title="Sign In"
          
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
              Welcome Back!
            </h2>

            <p className="text-sm text-foreground-secondary leading-relaxed max-w-sm mx-auto">
              You’ve successfully signed in. Redirecting to your HostOrbis dashboard...
            </p>

            <Button
              href="/"
              variant="primary"
              size="md"
              shape="rounded"
              className="mt-4"
            >
              Go to Dashboard
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <AuthInput
              type="email"
              placeholder="Email or Username"
              leftIcon={<Mail className="w-4 h-4" />}
              autoComplete="email"
              required
              error={errors.email?.message}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
            />

            <AuthInput
              type="password"
              placeholder="Password"
              leftIcon={<Lock className="w-4 h-4" />}
              autoComplete="current-password"
              required
              error={errors.password?.message}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />

            <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
              <AuthCheckbox
                label="Remember Me"
                {...register("rememberMe")}
              />

              <button
                type="button"
                onClick={() => setIsForgotModalOpen(true)}
                className="font-medium text-primary hover:underline transition-colors shrink-0 cursor-pointer ml-2"
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              shape="rounded"
              isLoading={isSubmitting}
              className="w-full h-11 sm:h-12 text-sm sm:text-base font-semibold uppercase tracking-wider shadow-sm hover:shadow-md transition-all mt-2"
            >
              Sign In
            </Button>

            <div className="text-center pt-2">
              <p className="text-xs sm:text-sm text-foreground-secondary">
                New to HostOrbis?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-primary hover:underline transition-colors ml-1"
                >
                  Sign Up!
                </Link>
              </p>
            </div>

            {/* <SocialAuthButtons dividerText="Or continue with" /> */}
          </form>
        )}
      </div>

      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
      />
    </>
  );
}
