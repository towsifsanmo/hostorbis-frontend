"use client";

import { useEffect, useRef, useState } from "react";
import { FaCircleChevronDown } from "react-icons/fa6";
import { IoIosCheckmarkCircle } from "react-icons/io";
import Button from "./Button";
import { cn, formatCleanNumber } from "@/lib/utils";

type PricingCardProps = {
  price: {
    plan: string;
    freeDomain?: boolean;
    amount: string | number;
    priceLabel?: string;
    currency?: string;
    discountRate?: string | number;
    feture: string[];
    period?: string;
  };
  isPopular?: boolean;
  billingCycle?: "monthly" | "yearly";
  buttonText?: string;
  className?: string;
};

export default function PricingCard({
  price,
  isPopular = false,
  billingCycle = "monthly",
  buttonText = "Purchase Plan",
  className,
}: PricingCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const featuresTopRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const bottomContentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const featuresList = price.feture;
  const firstFiveFeatures = featuresList.slice(0, 5);
  const remainingFeatures = featuresList.slice(5);
  const hasMoreFeatures = remainingFeatures.length > 0;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const parent = card.parentElement;
    if (!parent) return;

    const syncHeights = () => {
      const headerEl = headerRef.current;
      const topEl = featuresTopRef.current;
      const bodyEl = bodyRef.current;
      const bottomEl = bottomContentRef.current;
      if (!headerEl || !topEl || !bodyEl || !bottomEl) return;

      const cardStyle = window.getComputedStyle(card);
      const bodyStyle = window.getComputedStyle(bodyEl);
      const borderTop = parseFloat(cardStyle.borderTopWidth) || 0;
      const borderBottom = parseFloat(cardStyle.borderBottomWidth) || 0;
      const bodyPadTop = parseFloat(bodyStyle.paddingTop) || 0;
      const bodyPadBottom = parseFloat(bodyStyle.paddingBottom) || 0;

      const myCollapsedHeight = Math.ceil(
        headerEl.offsetHeight +
          topEl.offsetHeight +
          bottomEl.offsetHeight +
          bodyPadTop +
          bodyPadBottom +
          borderTop +
          borderBottom,
      );

      card.setAttribute("data-collapsed-height", String(myCollapsedHeight));

      const siblingCards = Array.from(
        parent.querySelectorAll<HTMLElement>("[data-pricing-card]"),
      );

      let maxCollapsedHeight = 0;
      siblingCards.forEach((c) => {
        const h = parseFloat(c.getAttribute("data-collapsed-height") || "0");
        if (h > maxCollapsedHeight) {
          maxCollapsedHeight = h;
        }
      });

      if (maxCollapsedHeight > 0) {
        siblingCards.forEach((c) => {
          const target = `${maxCollapsedHeight}px`;
          if (c.style.minHeight !== target) {
            c.style.minHeight = target;
          }
        });
      }
    };

    syncHeights();
    window.addEventListener("resize", syncHeights);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(syncHeights);
      if (headerRef.current) ro.observe(headerRef.current);
      if (featuresTopRef.current) ro.observe(featuresTopRef.current);
      if (bottomContentRef.current) ro.observe(bottomContentRef.current);
    }

    return () => {
      window.removeEventListener("resize", syncHeights);
      ro?.disconnect();
    };
  }, [price, billingCycle]);

  return (
    <article
      ref={cardRef}
      data-pricing-card
      className={cn(
        "relative mx-auto flex h-fit self-start w-full max-w-[416px] flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-[0_12px_40px_rgba(27,52,111,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_50px_rgba(27,52,111,0.14)] lg:max-w-none dark:bg-background-secondary dark:shadow-black/20",
        isPopular && "border-primary/50",
        className,
      )}
    >
      <header
        ref={headerRef}
        className="relative overflow-hidden bg-linear-to-br from-[#eef3ff] via-[#e7edff] to-[#dce6ff] px-5 py-6 dark:from-[#10152f] dark:via-[#111b46] dark:to-[#192c70]"
      >
        <div className="pointer-events-none absolute -right-10 -top-14 size-36 rounded-full border-[20px] border-white/35 dark:border-white/5" />
        <div className="pointer-events-none absolute -right-1 -top-5 size-20 rounded-full border border-primary/10 dark:border-white/10" />

        <div className="relative flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            {price.plan}
          </h3>
          {!isPopular && (
            <span className="shrink-0 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-bold text-primary dark:bg-white/10 dark:text-blue-200">
              {formatCleanNumber(price.discountRate ?? 30)}% OFF
            </span>
          )}
        </div>

        <div className="relative mt-3 flex min-h-11 items-baseline gap-1.5">
          {price.priceLabel ? (
            <p className="text-2xl font-extrabold tracking-tight text-primary dark:text-blue-200">
              {price.priceLabel}
            </p>
          ) : (
            <>
              <span className="text-3xl font-extrabold tracking-tight text-primary dark:text-blue-200">
                {price.currency ?? "৳"}
                {formatCleanNumber(price.amount)}
              </span>
              <span className="text-sm font-semibold text-slate-600 dark:text-blue-100/80">
                {price.period || (billingCycle === "yearly" ? "/yr" : "/mo")}
              </span>
            </>
          )}
        </div>

        {price.freeDomain && (
          <p className="relative mt-2 inline-flex rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-primary dark:bg-white/10 dark:text-blue-100">
            Free .com ·{" "}
            {billingCycle === "yearly"
              ? "Included in yearly plan"
              : "Available with yearly plan"}
          </p>
        )}
      </header>

      <div ref={bodyRef} className="flex flex-1 flex-col px-5 py-5">
        <div ref={featuresTopRef} className="space-y-3">
          {firstFiveFeatures.map((feature, index) => (
            <div key={`${feature}-${index}`} className="flex items-start gap-2.5">
              <IoIosCheckmarkCircle className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm leading-5 text-foreground/75">{feature}</p>
            </div>
          ))}
        </div>

        {hasMoreFeatures && (
          <div
            className={cn(
              "grid transition-[grid-template-rows] duration-300 ease-in-out",
              expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="space-y-3 pt-3">
                {remainingFeatures.map((feature, index) => (
                  <div
                    key={`${feature}-${index + 5}`}
                    className="flex items-start gap-2.5"
                  >
                    <IoIosCheckmarkCircle className="mt-0.5 size-5 shrink-0 text-primary" />
                    <p className="text-sm leading-5 text-foreground/75">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomContentRef} className="mt-auto pt-5">
          {hasMoreFeatures && (
            <button
              type="button"
              onClick={() => setExpanded((current) => !current)}
              aria-expanded={expanded}
              className="mb-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-primary"
            >
              <FaCircleChevronDown
                className={cn(
                  "transition-transform duration-300",
                  expanded && "rotate-180",
                )}
              />
              <span>{expanded ? "Collapse features" : "Expand features"}</span>
            </button>
          )}

          <Button
            className="w-full rounded-xl bg-primary font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
            variant="primary"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </article>
  );
}
