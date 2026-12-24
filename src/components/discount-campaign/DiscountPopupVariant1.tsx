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

export interface DiscountPopupVariant1Props {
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

export default function DiscountPopupVariant1({
  isOpen = true,
  onClose,
  discountPercentage = "60% OFF",
  title = "Supercharge Your Website with",
  highlightedTitle = "Ultra-Fast Hosting",
  couponCode = "HOST60",
  ctaText = "Claim 60% Discount Now",
  ctaLink = "/pricing",
  onCtaClick,
  imageSrc = "/campaign/server-campaign.jpg",
  targetDate,
}: DiscountPopupVariant1Props) {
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
      className="relative w-full max-w-[95%] sm:max-w-[560px] md:max-w-[820px] lg:max-w-[940px] xl:max-w-[1020px] 2xl:max-w-[1080px] overflow-hidden bg-card dark:bg-[#181831] shadow-2xl border border-border/80 dark:border-white/10 transition-all duration-300 font-sans"
    >
   
      <Button
        variant="ghost"
        size="icon-sm"
        shape="pill"
        onClick={onClose}
        aria-label="Close popup"
        className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 bg-black/10 dark:bg-white/15 text-foreground/80 hover:bg-black/20 dark:hover:bg-white/25 hover:text-foreground backdrop-blur-md shadow-sm"
      >
        <X className="h-4 w-4 sm:h-5 sm:w-5" />
      </Button>

      <div className="flex flex-col md:flex-row w-full">
        
        <div className="relative w-full md:w-[46%] lg:w-[44%] min-h-[220px] sm:min-h-[260px] md:min-h-[440px] lg:min-h-[480px] overflow-hidden bg-slate-900">
          
          <Image
            src={imageSrc}
            alt="Discount Campaign Banner"
            fill
            priority
            className="object-cover transition-transform duration-700 hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
          />

          
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30 pointer-events-none hidden md:block" />

          
          <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-10 flex flex-col gap-1">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-primary text-white px-3.5 py-1.5 sm:px-4 sm:py-2 font-black text-sm sm:text-base lg:text-lg shadow-xl border border-white/30 backdrop-blur-md">
              <span>{discountPercentage}</span>
            </div>
          </div>
        </div>

        
        <div className="w-full md:w-[54%] lg:w-[56%] p-5 sm:p-7 md:p-8 lg:p-9 flex flex-col justify-between">
          <div>
            
            <div className="mb-4">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-foreground leading-tight tracking-tight">
                {title}{" "}
                <span className="text-primary bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
                  {highlightedTitle}
                </span>
              </h2>
            </div>

            
            <div className="mb-4 p-3 sm:p-3.5 rounded-xl bg-[#F1EFFF] dark:bg-[#0C0C20] border border-primary/20">
              <div className="flex items-center justify-end mb-2">
                <span className="text-[10px] sm:text-xs font-bold text-primary">
                  Ends Soon
                </span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
                
                <div className="bg-white dark:bg-[#181831] rounded-lg py-1.5 sm:py-2 px-1 border border-border/80 shadow-2xs">
                  <span className="block text-base sm:text-xl lg:text-2xl font-black text-foreground tabular-nums">
                    {timeLeft.days}
                  </span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-bold text-foreground/60 tracking-wider">
                    Days
                  </span>
                </div>
                
                <div className="bg-white dark:bg-[#181831] rounded-lg py-1.5 sm:py-2 px-1 border border-border/80 shadow-2xs">
                  <span className="block text-base sm:text-xl lg:text-2xl font-black text-foreground tabular-nums">
                    {timeLeft.hours}
                  </span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-bold text-foreground/60 tracking-wider">
                    Hours
                  </span>
                </div>
                
                <div className="bg-white dark:bg-[#181831] rounded-lg py-1.5 sm:py-2 px-1 border border-border/80 shadow-2xs">
                  <span className="block text-base sm:text-xl lg:text-2xl font-black text-foreground tabular-nums">
                    {timeLeft.minutes}
                  </span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-bold text-foreground/60 tracking-wider">
                    Mins
                  </span>
                </div>
           
                <div className="bg-white dark:bg-[#181831] rounded-lg py-1.5 sm:py-2 px-1 border border-border/80 shadow-2xs">
                  <span className="block text-base sm:text-xl lg:text-2xl font-black text-primary tabular-nums">
                    {timeLeft.seconds}
                  </span>
                  <span className="block text-[9px] sm:text-[10px] uppercase font-bold text-foreground/60 tracking-wider">
                    Secs
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-[11px] sm:text-xs font-semibold text-foreground/70 mb-1">
                Apply Coupon Code At Checkout:
              </label>
              <div className="flex items-center justify-between gap-2 p-1.5 sm:p-2 rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 dark:bg-primary/10">
                <div className="flex items-center gap-2 pl-2">
                 <Tag className="h-4 w-4 text-primary" />
                  <span className="font-mono font-black text-base sm:text-lg tracking-wider text-foreground">
                    {couponCode}
                  </span>
                </div>

                <Button
                  type="button"
                  variant={copied ? "success" : "primary"}
                  size="sm"
                  shape="rounded"
                  onClick={handleCopy}
                  className="gap-1.5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold"
                  leftIcon={copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                >
                  {copied ? "Copied!" : "Copy Code"}
                </Button>
              </div>
            </div>
          </div>

          
          <div>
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
              className="group w-full gap-2 rounded-xl text-sm sm:text-base py-3 sm:py-3.5 px-6 shadow-md hover:shadow-primary/30 hover:shadow-lg"
              rightIcon={<ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />}
            >
              {ctaText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
