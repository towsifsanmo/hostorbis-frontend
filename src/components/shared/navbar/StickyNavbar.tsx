"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface StickyNavbarProps {
  children: React.ReactNode;
  className?: string;
}

export default function StickyNavbar({
  children,
  className,
}: StickyNavbarProps) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isStandalonePage =
    pathname === "/signin" ||
    pathname === "/signup" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/maintenance";

  if (isStandalonePage) return null;

  return (
    <header
      className={cn(
        "z-50 w-full dark:bg-[#100C1A] bg-background backdrop-blur-md transition-[box-shadow,border-color] duration-200",
        isScrolled
          ? "sticky top-0 border-b border-border shadow-xs"
          : "relative",
        className
      )}
    >
      {children}
    </header>
  );
}
