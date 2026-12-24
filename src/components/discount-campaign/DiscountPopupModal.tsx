"use client";

import React, { useEffect } from "react";
import DiscountPopupVariant1, { DiscountPopupVariant1Props } from "./DiscountPopupVariant1";
import DiscountPopupVariant2, { DiscountPopupVariant2Props } from "./DiscountPopupVariant2";

export type PopupVariant = "variant1" | "variant2";

export interface DiscountPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  variant?: PopupVariant;
  discountPercentage?: string;
  badgeText?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  couponCode?: string;
  ctaText?: string;
  ctaLink?: string;
  onCtaClick?: () => void;
  imageSrc?: string;
  targetDate?: Date | string;
  guaranteeText?: string;
}

export default function DiscountPopupModal({
  isOpen,
  onClose,
  variant = "variant1",
  ...props
}: DiscountPopupModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto animate-in fade-in duration-200">
      
      <div
        className="fixed inset-0 bg-black/65 dark:bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

    
      <div className="relative z-10 my-auto flex items-center justify-center w-full max-h-[95vh] overflow-y-auto transform scale-100 animate-in zoom-in-95 duration-200 py-4">
        {variant === "variant1" ? (
          <DiscountPopupVariant1 isOpen={true} onClose={onClose} {...props} />
        ) : (
          <DiscountPopupVariant2 isOpen={true} onClose={onClose} {...props} />
        )}
      </div>
    </div>
  );
}
