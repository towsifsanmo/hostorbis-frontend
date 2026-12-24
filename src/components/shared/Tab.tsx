"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

export interface TabOption {
  label: string;
  value: string;
  badge?: string;
}

export interface PlanToggleProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tabOptions?: TabOption[];
  containerClassName?: string;
  className?: string;
}

const defaultOptions: TabOption[] = [
  { label: "Monthly Plan", value: "monthly" },
  { label: "Yearly Plan", value: "yearly" },
];

export default function Tab({
  activeTab,
  setActiveTab,
  tabOptions = defaultOptions,
  containerClassName,
  className,
}: PlanToggleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const hasAnimatedRef = useRef<boolean>(false);

  const [highlightStyle, setHighlightStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const updateHighlight = useCallback(() => {
    const container = containerRef.current;
    const activeEl = tabRefs.current[activeTab];
    if (!container || !activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();

    setHighlightStyle({
      left: activeRect.left - containerRect.left,
      top: activeRect.top - containerRect.top,
      width: activeRect.width,
      height: activeRect.height,
      ready: true,
    });
  }, [activeTab]);

  useEffect(() => {
    updateHighlight();
    // After the initial position is measured, enable transition animation
    const timer = setTimeout(() => {
      hasAnimatedRef.current = true;
    }, 50);

    const handleResize = () => {
      updateHighlight();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [updateHighlight]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative inline-flex items-center bg-white dark:bg-background-secondary p-1 lg:py-1.25 2xl:p-1.5 rounded-full border border-border shadow-xs",
        containerClassName,
        className
      )}
    >
      {/* Smooth Physical Sliding Highlight Pill */}
      <div
        className={cn(
          "absolute top-0 left-0 rounded-full bg-[#E4E8FE] dark:bg-primary shadow-xs pointer-events-none",
          highlightStyle.ready && hasAnimatedRef.current
            ? "transition-[transform,width,height] duration-400 ease-[cubic-bezier(0.25,1,0.5,1)]"
            : "transition-opacity duration-200"
        )}
        style={{
          transform: `translate3d(${highlightStyle.left}px, ${highlightStyle.top}px, 0)`,
          width: `${highlightStyle.width}px`,
          height: `${highlightStyle.height}px`,
          opacity: highlightStyle.ready ? 1 : 0,
        }}
        aria-hidden="true"
      />

      {tabOptions.map((tab) => {
        const isActive = activeTab === tab.value;
        return (
          <button
            key={tab.value}
            ref={(el) => {
              tabRefs.current[tab.value] = el;
            }}
            type="button"
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "relative z-10 inline-flex items-center justify-center gap-1.5 px-4 sm:px-6 md:px-8 lg:px-7 xl:px-8 2xl:px-10 py-1.5 sm:py-2 md:py-2.5 lg:py-1.5 2xl:py-2 text-xs sm:text-sm md:text-base lg:text-[15px] xl:text-base 2xl:text-xl font-bold rounded-full transition-colors duration-300 urbanist cursor-pointer select-none",
              isActive
                ? "text-primary dark:text-white"
                : "text-foreground-secondary hover:text-foreground"
            )}
          >
            <span>{tab.label}</span>
            {tab.badge && (
              <span
                className={cn(
                  "text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full transition-colors",
                  isActive
                    ? "bg-primary text-white"
                    : "bg-primary/10 text-primary dark:text-foreground-secondary"
                )}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
