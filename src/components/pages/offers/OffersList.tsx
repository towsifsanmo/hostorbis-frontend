"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, Copy, Sparkles, Tag } from "lucide-react";
import type { OfferItem } from "@/types/offer";

function getTimeLeftParts(targetMs: number, nowMs: number) {
  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

function splitDiscount(discount: string) {
  const parts = discount.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { value: discount, label: "" };
  }
  return {
    value: parts[0],
    label: parts.slice(1).join(" "),
  };
}

function CompactCountdown({
  endsAt,
  nowMs,
}: {
  endsAt: string | null;
  nowMs: number | null;
}) {
  const parsedMs = endsAt ? new Date(endsAt).getTime() : NaN;
  const parts =
    nowMs === null || Number.isNaN(parsedMs)
      ? { days: "00", hours: "00", minutes: "00", seconds: "00" }
      : getTimeLeftParts(parsedMs, nowMs);

  const units = [
    { value: parts.days, suffix: "d" },
    { value: parts.hours, suffix: "h" },
    { value: parts.minutes, suffix: "m" },
    { value: parts.seconds, suffix: "s" },
  ];

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F6FF] dark:bg-[#13173A] border border-primary/15 px-3 py-2">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary dark:text-blue-300 shrink-0">
        <Clock className="size-3.5" />
        <span>Ends in</span>
      </span>

      <div className="flex items-center gap-1.5">
        {units.map((u) => (
          <span
            key={u.suffix}
            className="inline-flex items-baseline rounded-md bg-white dark:bg-[#0B0E26] border border-border px-1.5 py-0.5 font-mono text-xs font-bold tabular-nums text-foreground"
          >
            {u.value}
            <span className="ml-0.5 text-[10px] font-medium text-foreground-secondary">
              {u.suffix}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function OffersList({ offers = [] }: { offers?: OfferItem[] }) {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState<number | null>(null);

  const activeOffers = [...offers]
    .filter((item) => item.status !== false && item.type === "page")
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  const featuredOffer =
    activeOffers.find((item) => item.is_featured) ?? activeOffers[0];
  const remainingOffers = featuredOffer
    ? activeOffers.filter((item) => item.id !== featuredOffer.id)
    : [];
  const highlightOffers = remainingOffers.slice(0, 2);
  const standardOffers = remainingOffers.slice(2);

  useEffect(() => {
    setNowMs(Date.now());

    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopy = async (id: number, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const renderCouponBox = (
    id: number,
    code: string,
    darkSurface = false,
  ) => {
    if (!code) return null;
    const isCopied = copiedId === id;

    return (
      <div
        className={`flex items-center justify-between gap-2 rounded-xl border border-dashed px-3.5 py-2 ${
          darkSurface
            ? "border-white/30 bg-white/10"
            : "border-primary/40 bg-primary/5"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`text-xs font-medium ${
              darkSurface ? "text-white/75" : "text-foreground-secondary"
            }`}
          >
            Code
          </span>
          <span
            className={`font-mono text-sm font-bold tracking-wider ${
              darkSurface ? "text-white" : "text-primary dark:text-blue-300"
            }`}
          >
            {code}
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleCopy(id, code)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
            darkSurface
              ? "border-white/25 bg-white/15 text-white hover:bg-white/25"
              : "border-border bg-white dark:bg-[#141738] text-foreground hover:border-primary/50 hover:text-primary"
          }`}
        >
          {isCopied ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    );
  };

  if (activeOffers.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-white dark:bg-[#0C0C20] p-10 text-center">
        <p className="text-sm sm:text-base text-foreground-secondary">
          No active offers available right now
        </p>
      </div>
    );
  }

  const featuredParsedMs = featuredOffer?.ends_at
    ? new Date(featuredOffer.ends_at).getTime()
    : NaN;
  const featuredTimeLeft =
    nowMs === null || Number.isNaN(featuredParsedMs)
      ? { days: "00", hours: "00", minutes: "00", seconds: "00" }
      : getTimeLeftParts(featuredParsedMs, nowMs);

  const countdownBlocks = [
    { label: "Days", value: featuredTimeLeft.days },
    { label: "Hours", value: featuredTimeLeft.hours },
    { label: "Mins", value: featuredTimeLeft.minutes },
    { label: "Secs", value: featuredTimeLeft.seconds },
  ];

  const featuredDiscount = featuredOffer
    ? splitDiscount(featuredOffer.discount)
    : { value: "", label: "" };

  return (
    <div className="space-y-6">
      {/* 1. Spotlight Featured Deal with Live Countdown */}
      {featuredOffer && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1033] via-[#1338B8] to-[#1355F4] p-6 sm:p-8 lg:p-10 text-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                <Sparkles className="size-3.5" />
                <span>{featuredOffer.badge}</span>
              </div>

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="urbanist text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                  {featuredDiscount.value} {featuredDiscount.label}
                </span>
                <h2 className="urbanist text-xl sm:text-2xl lg:text-3xl font-bold text-white/95">
                  {featuredOffer.title}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-white/80 max-w-xl">
                {featuredOffer.description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 max-w-lg">
                <div className="flex-1">
                  {renderCouponBox(
                    featuredOffer.id,
                    featuredOffer.promo_code,
                    true,
                  )}
                </div>

                <Link
                  href={featuredOffer.button_url || "/"}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-[#0B1033] hover:bg-white/90 transition-colors shrink-0"
                >
                  <span>{featuredOffer.button_text || "Claim Offer"}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-5 sm:p-6">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
                  <Clock className="size-4" />
                  <span>Offer Ends In</span>
                </div>

                <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                  {countdownBlocks.map((block) => (
                    <div
                      key={block.label}
                      className="flex flex-col items-center justify-center rounded-xl bg-[#070B24]/60 border border-white/10 py-3 px-2"
                    >
                      <span className="urbanist text-2xl sm:text-3xl font-extrabold tabular-nums leading-none">
                        {block.value}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-white/70 mt-1.5">
                        {block.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Highlight Split Cards (2-Column Horizontal Layout with Countdown) */}
      {highlightOffers.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {highlightOffers.map((offer) => {
            const disc = splitDiscount(offer.discount);
            return (
              <div
                key={offer.id}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-border bg-white dark:bg-[#0C0C20] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="sm:w-44 shrink-0 bg-[#EEF2FF] dark:bg-[#111742] px-6 py-6 flex flex-col items-start sm:items-center justify-center sm:text-center border-b sm:border-b-0 sm:border-r border-border">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary dark:text-blue-300 mb-1">
                    {offer.badge}
                  </span>
                  <span className="urbanist text-4xl font-black text-primary dark:text-white leading-none">
                    {disc.value}
                  </span>
                  {disc.label && (
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/80 dark:text-blue-300 mt-1">
                      {disc.label}
                    </span>
                  )}
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="urbanist text-xl font-bold text-foreground mb-1.5">
                      {offer.title}
                    </h3>
                    <p className="text-sm text-foreground-secondary">
                      {offer.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <CompactCountdown
                      endsAt={offer.ends_at}
                      nowMs={nowMs}
                    />
                    {renderCouponBox(offer.id, offer.promo_code)}

                    <Link
                      href={offer.button_url || "/"}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary dark:text-blue-300 hover:underline"
                    >
                      <span>{offer.button_text || "Claim Offer"}</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 3. Standard Compact Cards (3-Column Grid with Countdown) */}
      {standardOffers.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {standardOffers.map((offer) => (
            <div
              key={offer.id}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-white dark:bg-[#0C0C20] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary">
                    {offer.badge}
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 dark:bg-primary/20 px-2.5 py-1 text-xs font-bold text-primary dark:text-blue-300 shrink-0">
                    <Tag className="size-3" />
                    <span>{offer.discount}</span>
                  </span>
                </div>

                <h3 className="urbanist text-lg font-bold text-foreground mb-1.5">
                  {offer.title}
                </h3>
                <p className="text-sm text-foreground-secondary mb-5">
                  {offer.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-border/70">
                <CompactCountdown
                  endsAt={offer.ends_at}
                  nowMs={nowMs}
                />
                {renderCouponBox(offer.id, offer.promo_code)}

                <Link
                  href={offer.button_url || "/"}
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
                >
                  <span>{offer.button_text || "Claim Offer"}</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
