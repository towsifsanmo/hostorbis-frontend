"use client";

import { useState, useEffect, useRef } from "react";

export const DEFAULT_SUGGESTION_TLDS = ["com", "net", "org", "xyz", "com.bd", "bd"];

export const DOMAIN_PRICES: Record<string, string> = {
  com: "৳1,590/yr",
  net: "৳1,750/yr",
  org: "৳1,450/yr",
  xyz: "৳399/yr",
  shop: "৳399/yr",
  online: "৳399/yr",
  site: "৳399/yr",
  info: "৳1,850/yr",
  "com.bd": "৳1,990/2yr",
  bd: "৳1,990/2yr",
};

export interface SuggestionItem {
  domain: string;
  tld: string;
  checked: boolean;
  availability?: "available" | "unavailable" | "unknown";
  price?: string;
}

export function useDomainSuggestions(keyword: string, targetTlds = DEFAULT_SUGGESTION_TLDS) {
  const [items, setItems] = useState<SuggestionItem[]>([]);
  const [loading, setLoading] = useState(false);
  const checkedMapRef = useRef<Record<string, "available" | "unavailable" | "unknown">>({});

  const cleanKeyword = keyword
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/^\.+/, "")
    .split("/")[0]
    .split(".")[0]
    .replace(/[^a-z0-9-]/g, "");

  useEffect(() => {
    if (!cleanKeyword) {
      setItems([]);
      setLoading(false);
      return;
    }

    const initialSuggestions: SuggestionItem[] = targetTlds.map((tld) => {
      const domain = `${cleanKeyword}.${tld}`;
      const cached = checkedMapRef.current[domain];
      return {
        domain,
        tld,
        checked: Boolean(cached),
        availability: cached,
        price: DOMAIN_PRICES[tld] || undefined,
      };
    });

    setItems(initialSuggestions);
  }, [cleanKeyword, targetTlds]);

  useEffect(() => {
    if (!cleanKeyword) {
      setLoading(false);
      return;
    }

    const uncheckedDomains = targetTlds
      .map((tld) => `${cleanKeyword}.${tld}`)
      .filter((domain) => !checkedMapRef.current[domain]);

    if (uncheckedDomains.length === 0) {
      setLoading(false);
      return;
    }

    
    setLoading(true);

    let isCancelled = false;
    let activeAbortController: AbortController | null = null;

    const timer = setTimeout(async () => {
      for (const domain of uncheckedDomains) {
        if (isCancelled) break;
        if (checkedMapRef.current[domain]) continue;

        try {
          activeAbortController = new AbortController();
          const res = await fetch("/api/domain-check", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ domain }),
            signal: activeAbortController.signal,
          });
          const data = await res.json();

          if (!isCancelled && res.ok && data.availability) {
            checkedMapRef.current[domain] = data.availability;
            setItems((prev) =>
              prev.map((item) =>
                item.domain === domain
                  ? { ...item, checked: true, availability: data.availability }
                  : item
              )
            );
          }
        } catch (err: any) {
          if (err?.name === "AbortError") break;
          
        }

        if (isCancelled) break;
        
        await new Promise((r) => setTimeout(r, 350));
      }

      if (!isCancelled) {
        setLoading(false);
      }
    }, 250);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
      if (activeAbortController) {
        activeAbortController.abort();
      }
    };
  }, [cleanKeyword, targetTlds]);

  const checkDomain = async (domain: string) => {
    if (checkedMapRef.current[domain]) return checkedMapRef.current[domain];
    setLoading(true);
    try {
      const res = await fetch("/api/domain-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain }),
      });
      const data = await res.json();
      if (res.ok && data.availability) {
        checkedMapRef.current[domain] = data.availability;
        setItems((prev) =>
          prev.map((item) =>
            item.domain === domain
              ? { ...item, checked: true, availability: data.availability }
              : item
          )
        );
        return data.availability as "available" | "unavailable" | "unknown";
      }
      return "unknown";
    } catch {
      return "unknown";
    } finally {
      setLoading(false);
    }
  };

  const getCachedAvailability = (domain: string) => checkedMapRef.current[domain];

  const setCachedAvailability = (
    domain: string,
    status: "available" | "unavailable" | "unknown"
  ) => {
    checkedMapRef.current[domain] = status;
    setItems((prev) =>
      prev.map((item) =>
        item.domain === domain
          ? { ...item, checked: true, availability: status }
          : item
      )
    );
  };

  return {
    items,
    loading,
    checkDomain,
    cleanKeyword,
    getCachedAvailability,
    setCachedAvailability,
  };
}
