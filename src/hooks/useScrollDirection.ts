"use client";

import { useState, useEffect, useRef } from "react";

interface UseScrollDirectionOptions {
  threshold?: number;
  topThreshold?: number;
}

export function useScrollDirection({
  threshold = 8,
  topThreshold = 20,
}: UseScrollDirectionOptions = {}) {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isAtTop, setIsAtTop] = useState<boolean>(true);

  const lastScrollYRef = useRef<number>(0);
  const isVisibleRef = useRef<boolean>(true);

  useEffect(() => {
    let ticking = false;

    const updateScrollDirection = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      const diff = currentScrollY - lastScrollYRef.current;

      const atTop = currentScrollY <= topThreshold;
      setIsAtTop(atTop);

      
      const isMenuOpen = Boolean(
        document.querySelector('[data-state="open"]') ||
        document.querySelector('[aria-modal="true"]') ||
        document.querySelector('[data-dropdown-open="true"]')
      );

      if (isMenuOpen) {
        if (!isVisibleRef.current) {
          isVisibleRef.current = true;
          setIsVisible(true);
        }
        lastScrollYRef.current = currentScrollY;
        ticking = false;
        return;
      }

      
      if (atTop) {
        if (!isVisibleRef.current) {
          isVisibleRef.current = true;
          setIsVisible(true);
        }
        lastScrollYRef.current = currentScrollY;
        ticking = false;
        return;
      }

      
      if (Math.abs(diff) >= threshold) {
        if (diff > 0 && isVisibleRef.current) {
          
          isVisibleRef.current = false;
          setIsVisible(false);
        } else if (diff < 0 && !isVisibleRef.current) {
    
          isVisibleRef.current = true;
          setIsVisible(true);
        }
        lastScrollYRef.current = currentScrollY;
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollDirection);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold, topThreshold]);

  return { isVisible, isAtTop };
}
