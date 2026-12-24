"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/ui/button";
import {
  X,
  Copy,
  Check,
  Sparkles,
  Clock,
  ShieldCheck,
  ArrowRight,
  Zap,
  Tag,
} from "lucide-react";

export interface DiscountPopupVariant2Props {
  isOpen?: boolean;
  onClose?: () => void;
  discountPercentage?: string;
  title?: string;
  highlightedTitle?: string;
  couponCode?: string;
  ctaText?: string;
  ctaLink?: string;
  onCtaClick?: () => void;
  imageSrc?: string;
  targetDate?: Date | string;
}

export default function DiscountPopupVariant2({
  isOpen = true,
  onClose,
  discountPercentage = "60% OFF",
  title = "Get Special Discount on",
  highlightedTitle = "Fast Cloud Hosting",
  couponCode = "HOST60",
  ctaText = "Claim 60% Discount Now",
  ctaLink = "/pricing",
  onCtaClick,
  imageSrc = "/campaign/rocket-campaign.jpg",
  targetDate,
}: DiscountPopupVariant2Props) {
  const [copied, setCopied] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: "02",
    hours: "14",
    minutes: "32",
    seconds: "45",
  });

  useEffect(() => {
    let endTime: number;
    if (targetDate) {
      endTime = new Date(targetDate).getTime();
    } else {
      endTime =
        Date.now() + (2 * 24 * 60 * 60 + 14 * 60 * 60 + 32 * 60 + 45) * 1000;
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const difference = Math.max(0, endTime - now);

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const m = Math.floor((difference / (1000 * 60)) % 60);
      const s = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        seconds: String(s).padStart(2, "0"),
      });

      if (difference <= 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(couponCode);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="relative w-full max-w-[95%] sm:max-w-[480px] md:max-w-[520px] lg:max-w-[550px] overflow-hidden rounded-3xl bg-card dark:bg-[#181831] shadow-2xl border border-border/80 dark:border-white/10 transition-all duration-300 font-sans"
    >
      <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-[#F1EFFF] via-[#f4f1fd] to-transparent dark:from-[#232348] dark:via-[#181831] dark:to-transparent pointer-events-none" />

      <Button
        variant="ghost"
        size="icon-sm"
        shape="pill"
        onClick={onClose}
        aria-label="Close popup"
        className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 bg-black/5 dark:bg-white/10 text-foreground/70 hover:bg-black/10 dark:hover:bg-white/20 hover:text-foreground backdrop-blur-md shadow-2xs"
      >
        <X className="h-4 w-4 sm:h-5 sm:w-5" />
      </Button>

      <div className="relative z-10 p-5 sm:p-7 md:p-8 flex flex-col items-center text-center">
        <div className="relative my-1 flex items-center justify-center">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shadow-lg border border-primary/20 bg-white dark:bg-[#12122b] p-1.5">
            <Image
              src={imageSrc}
              alt="Campaign Discount Offer"
              fill
              priority
              className="object-cover rounded-xl transition-transform duration-300 hover:scale-105"
              sizes="(max-width: 640px) 144px, 176px"
            />
          </div>

          <div className="absolute -bottom-2 -right-2 sm:-bottom-2 sm:-right-2 flex items-center gap-1 rounded-xl bg-primary text-white px-3 py-1.5 sm:px-3.5 sm:py-1.5 font-black text-sm sm:text-base shadow-lg border border-white/40">
            <span>{discountPercentage}</span>
          </div>
        </div>

        <div className="mt-4 mb-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground leading-tight tracking-tight">
            {title}{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
              {highlightedTitle}
            </span>
          </h2>
        </div>

        <div className="w-full mb-4 p-3 rounded-2xl bg-[#F1EFFF]/70 dark:bg-[#0C0C20] border border-primary/20">
          <div className="flex items-center justify-end mb-2">
            <span className="text-[10px] sm:text-xs font-bold text-primary">
              Ends Soon
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="bg-white dark:bg-[#181831] rounded-xl py-1.5 px-1 border border-border/80 shadow-2xs">
              <span className="block text-lg sm:text-xl font-black text-foreground tabular-nums">
                {timeLeft.days}
              </span>
              <span className="block text-[9px] uppercase font-bold text-foreground/60 tracking-wider">
                Days
              </span>
            </div>

            <div className="bg-white dark:bg-[#181831] rounded-xl py-1.5 px-1 border border-border/80 shadow-2xs">
              <span className="block text-lg sm:text-xl font-black text-foreground tabular-nums">
                {timeLeft.hours}
              </span>
              <span className="block text-[9px] uppercase font-bold text-foreground/60 tracking-wider">
                Hours
              </span>
            </div>

            <div className="bg-white dark:bg-[#181831] rounded-xl py-1.5 px-1 border border-border/80 shadow-2xs">
              <span className="block text-lg sm:text-xl font-black text-foreground tabular-nums">
                {timeLeft.minutes}
              </span>
              <span className="block text-[9px] uppercase font-bold text-foreground/60 tracking-wider">
                Mins
              </span>
            </div>

            <div className="bg-white dark:bg-[#181831] rounded-xl py-1.5 px-1 border border-border/80 shadow-2xs">
              <span className="block text-lg sm:text-xl font-black text-primary tabular-nums">
                {timeLeft.seconds}
              </span>
              <span className="block text-[9px] uppercase font-bold text-foreground/60 tracking-wider">
                Secs
              </span>
            </div>
          </div>
        </div>

        <div className="w-full mb-3.5">
          <div className="flex items-center justify-between gap-2 p-1.5 sm:p-2 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 dark:bg-primary/10">
            <div className="flex items-center gap-2 pl-2">
              <Tag className="h-4 w-4 text-primary" />
              <div className="text-left">
                <span className="block text-[9px] uppercase font-bold text-foreground/60 leading-none">
                  Coupon Code
                </span>
                <span className="block font-mono font-black text-base sm:text-lg tracking-wider text-foreground leading-tight">
                  {couponCode}
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant={copied ? "success" : "primary"}
              size="sm"
              shape="rounded"
              onClick={handleCopy}
              className="gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold shadow-xs"
              leftIcon={copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            >
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
        </div>

        <Button
          href={ctaLink}
          size="lg"
          shape="rounded"
          onClick={(e) => {
            if (onCtaClick) {
              e.preventDefault();
              onCtaClick();
            }
          }}
          className="group w-full gap-2 rounded-xl text-sm sm:text-base py-3 sm:py-3.5 px-6 shadow-md hover:shadow-primary/30"
          rightIcon={<ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />}
        >
          {ctaText}
        </Button>
      </div>
    </div>
  );
}
