"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { X, Mail, CheckCircle2 } from "lucide-react";
import Button from "@/components/shared/Button";
import AuthInput from "./AuthInput";

interface ForgotPasswordFormData {
  resetEmail: string;
}

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ForgotPasswordModal({
  isOpen,
  onClose,
}: ForgotPasswordModalProps) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    defaultValues: {
      resetEmail: "",
    },
  });

  if (!isOpen) return null;

  const onSubmit = async (data: ForgotPasswordFormData) => {
    // Simulate API request to send password reset link
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmittedEmail(data.resetEmail);
    setIsSuccess(true);
  };

  const handleClose = () => {
    reset();
    setIsSuccess(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 p-1.5 rounded-lg text-foreground-secondary/70 hover:text-foreground hover:bg-background-secondary transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <h3 className="urbanist text-xl font-bold text-foreground">
              Reset Link Sent
            </h3>

            <p className="text-xs sm:text-sm text-foreground-secondary leading-relaxed">
              We’ve sent a password reset link to{" "}
              <strong className="text-foreground">{submittedEmail}</strong>.
              Please check your inbox and spam folder.
            </p>

            <Button
              type="button"
              variant="primary"
              size="md"
              shape="rounded"
              onClick={handleClose}
              className="w-full mt-4"
            >
              Back to Sign In
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="text-left mb-5">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                <Mail className="w-5 h-5" />
              </div>

              <h3 className="urbanist text-xl font-bold text-foreground mb-1">
                Reset your password
              </h3>

              <p className="text-xs sm:text-sm text-foreground-secondary">
                Enter your account email and we'll send you instructions to reset your password.
              </p>
            </div>

            <AuthInput
              label="Email Address"
              type="email"
              placeholder="name@company.com"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.resetEmail?.message}
              {...register("resetEmail", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
            />

            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                size="md"
                shape="rounded"
                onClick={handleClose}
                disabled={isSubmitting}
                className="w-1/2"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="primary"
                size="md"
                shape="rounded"
                isLoading={isSubmitting}
                className="w-1/2"
              >
                Send Link
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
