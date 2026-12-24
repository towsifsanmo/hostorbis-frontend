"use client";

import React, { useState, useEffect, useRef } from "react";
import Button from "./Button";
import {
  useDomainSuggestions,
  DOMAIN_PRICES,
} from "@/hooks/useDomainSuggestions";
import { extractTld, findWhoisForTld } from "@/lib/whois-config";
import { cn } from "@/lib/utils";

type Availability = "available" | "unavailable" | "unknown";

interface SearchResult {
  domain: string;
  tld: string;
  availability: Availability;
  source?: string;
  message?: string;
  price?: string;
}

interface SearchDomainProps {
  className?: string;
  placeholder?: string;
  children?: React.ReactNode;
  badges?: React.ReactNode;
}

export default function SearchDomain({
  className = "",
  placeholder = "Search Domain",
  children,
  badges,
}: SearchDomainProps) {
  const badgeContent = badges || children;
  const [input, setInput] = useState<string>("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchCount, setSearchCount] = useState<number>(0);
  const autoCheckAbortRef = useRef<AbortController | null>(null);

  const {
    items: suggestions,
    loading: suggestionsLoading,
    cleanKeyword,
    getCachedAvailability,
    setCachedAvailability,
  } = useDomainSuggestions(input);

  const cleanDomainInput = (raw: string): string => {
    return raw
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .split("/")[0]
      .replace(/\s+/g, "");
  };

  const getDomainDetails = (raw: string) => {
    const clean = cleanDomainInput(raw);
    if (!clean || !clean.includes(".")) {
      return { isComplete: false, domain: clean, name: clean, tld: "" };
    }
    if (clean.endsWith(".")) {
      const name = clean.replace(/\.+$/, "");
      return { isComplete: false, domain: name, name, tld: "" };
    }

    const tld = extractTld(clean);
    const lastPart = clean.split(".").pop() || "";
    const name = clean.slice(0, clean.length - tld.length - (tld ? 1 : 0));

    const hasValidTld = Boolean(
      findWhoisForTld(tld) || (lastPart.length >= 2 && /^[a-z]+$/.test(lastPart))
    );
    const isComplete = Boolean(hasValidTld && name.length >= 1 && tld.length >= 2);

    return {
      isComplete,
      domain: clean,
      name,
      tld: tld || lastPart,
    };
  };

  useEffect(() => {
    const { isComplete, domain, tld } = getDomainDetails(input);

    if (!isComplete) {
      if (result && cleanDomainInput(input) !== cleanDomainInput(result.domain)) {
        setResult(null);
      }
      return;
    }

    if (result && result.domain === domain) {
      return;
    }

    const cached = getCachedAvailability(domain);
    if (cached) {
      setResult({
        domain,
        tld,
        availability: cached,
        price: DOMAIN_PRICES[tld] || undefined,
      });
      return;
    }

    let isCancelled = false;
    const timer = setTimeout(async () => {
      if (autoCheckAbortRef.current) {
        autoCheckAbortRef.current.abort();
      }
      const controller = new AbortController();
      autoCheckAbortRef.current = controller;

      setIsSearching(true);
      setSearchError(null);

      try {
        const res = await fetch("/api/domain-check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ domain }),
          signal: controller.signal,
        });

        const data = await res.json();
        if (!isCancelled && res.ok && data.availability) {
          setCachedAvailability(domain, data.availability);
          setResult({
            domain: data.domain,
            tld: data.tld,
            availability: data.availability,
            source: data.source,
            message: data.message,
            price: DOMAIN_PRICES[tld] || undefined,
          });
          setSearchCount((prev) => prev + 1);
        }
      } catch {
      } finally {
        if (!isCancelled) {
          setIsSearching(false);
        }
      }
    }, 350);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
      if (autoCheckAbortRef.current) {
        autoCheckAbortRef.current.abort();
      }
    };
  }, [input, result, getCachedAvailability, setCachedAvailability]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawClean = cleanDomainInput(input);
    if (!rawClean) return;

    if (autoCheckAbortRef.current) {
      autoCheckAbortRef.current.abort();
    }

    const stripped = rawClean.replace(/^\.+/, "");
    if (!stripped) return;

    const targetDomain = stripped.includes(".") ? stripped : `${stripped}.com`;
    const tld = extractTld(targetDomain) || "com";

    const cached = getCachedAvailability(targetDomain);
    if (cached) {
      setResult({
        domain: targetDomain,
        tld,
        availability: cached,
        price: DOMAIN_PRICES[tld] || undefined,
      });
      setSearchCount((prev) => prev + 1);
      return;
    }

    setSearchError(null);
    setIsSearching(true);

    try {
      const res = await fetch("/api/domain-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: targetDomain }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSearchError(data.error || "Domain check failed. Please try again.");
        return;
      }

      setCachedAvailability(targetDomain, data.availability);
      setResult({
        domain: data.domain,
        tld: data.tld,
        availability: data.availability,
        source: data.source,
        message: data.message,
        price: DOMAIN_PRICES[tld] || undefined,
      });
      setSearchCount((prev) => prev + 1);
    } catch {
      setSearchError("Network error. Please check your internet connection.");
    } finally {
      setIsSearching(false);
    }
  };

  const getRegistrationUrl = (domain: string) =>
    `https://my.hostorbis.com/cart.php?a=add&domain=register&query=${encodeURIComponent(domain)}`;

  const getTransferUrl = (domain: string) =>
    `https://my.hostorbis.com/cart.php?a=add&domain=transfer&query=${encodeURIComponent(domain)}`;

  const handleClear = () => {
    if (autoCheckAbortRef.current) {
      autoCheckAbortRef.current.abort();
    }
    setInput("");
    setResult(null);
    setSearchError(null);
    setIsSearching(false);
    setSearchCount(0);
  };

  const isAvail = result?.availability === "available";
  const isUnavail = result?.availability === "unavailable";
  const isBusy = isSearching || suggestionsLoading;

  return (
    <div className={cn("w-full flex flex-col items-center justify-center px-2 sm:px-4", className)}>
      <form
        onSubmit={handleSearch}
        className="border w-full max-w-full sm:max-w-xl lg:max-w-2xl overflow-hidden rounded-md sm:rounded-lg inline-flex border-border bg-background-secondary transition-all focus-within:ring-2 focus-within:ring-primary/40 focus-within:border-primary dark:border-secondary shadow-xs"
      >
        <div className="relative flex-1 min-w-0 flex items-center">
          <input
            value={input}
            onChange={(e) => {
              const val = e.target.value;
              setInput(val);
              if (searchError) setSearchError(null);
              if (result && cleanDomainInput(val) !== cleanDomainInput(result.domain)) {
                setResult(null);
              }
            }}
            placeholder={placeholder}
            className="outline-none w-full py-2.5 px-3.5 sm:py-3 sm:px-4 text-sm bg-transparent text-foreground placeholder:text-foreground-secondary/70"
            type="text"
            autoComplete="off"
            spellCheck={false}
          />
          {input && (
            <button
              type="button"
              onClick={handleClear}
              className="mr-2 sm:mr-3 p-1 sm:p-1.5 rounded-full text-foreground-secondary hover:text-foreground hover:bg-foreground/10 transition-colors shrink-0"
              aria-label="Clear search"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <Button
          type="submit"
          className="rounded-l-none px-4 sm:px-6 text-sm font-semibold min-w-[72px] sm:min-w-[96px] shrink-0 flex items-center justify-center transition-all"
        >
          {isBusy ? (
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 animate-spin text-white shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-label="Checking availability..."
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          ) : (
            "Search"
          )}
        </Button>
      </form>

      {badgeContent && (
        <div className="w-full flex justify-center mt-3 sm:mt-4 max-w-full overflow-hidden">
          {badgeContent}
        </div>
      )}

      {searchError && (
        <div className="w-full max-w-full sm:max-w-xl lg:max-w-2xl mt-3 sm:mt-4 p-3 rounded-lg border border-border bg-background-secondary text-foreground text-xs sm:text-sm flex items-center justify-between gap-3 shadow-2xs">
          <span className="break-words">{searchError}</span>
          <button
            onClick={() => setSearchError(null)}
            className="text-xs font-semibold text-primary underline hover:no-underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {(result || ((suggestions.length > 0 || suggestionsLoading) && cleanKeyword)) && (
        <div
          key={`search-results-${cleanKeyword || result?.domain || "idle"}-${searchCount}`}
          className="w-full flex flex-col items-center justify-center max-w-full"
        >
          {result && (
            <div
              style={{ animationDelay: "60ms" }}
              className={cn(
                "w-full max-w-full sm:max-w-xl lg:max-w-2xl mt-4 p-4 sm:p-5 rounded-xl border bg-background-secondary shadow-sm transition-all duration-300 animate-result-entrance",
                "border-border"
              )}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-5">
                <div className="space-y-1.5 sm:space-y-2 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {isAvail ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20 shadow-2xs uppercase tracking-wide">
                        Domain Available
                      </span>
                    ) : isUnavail ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 shadow-2xs uppercase tracking-wide">
                        Already Registered
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shadow-2xs uppercase tracking-wide">
                        Inconclusive
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline flex-wrap gap-x-0.5 min-w-0">
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight break-all">
                      {result.domain.slice(0, result.domain.length - result.tld.length - (result.tld ? 1 : 0))}
                    </span>
                    <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight shrink-0">
                      .{result.tld}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end justify-center gap-2 sm:gap-3 pt-3 sm:pt-0 sm:shrink-0 border-t border-border/60 sm:border-t-0">
                  <div className="w-full sm:w-auto">
                    {isAvail ? (
                      <Button
                        size="md"
                        variant="primary"
                        href={getRegistrationUrl(result.domain)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-5 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-200 justify-center"
                      >
                        Register Now
                      </Button>
                    ) : isUnavail ? (
                      <Button
                        size="md"
                        variant="outline"
                        href={getTransferUrl(result.domain)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 justify-center"
                      >
                        Transfer Domain
                      </Button>
                    ) : (
                      <Button
                        size="md"
                        variant="outline"
                        href={getRegistrationUrl(result.domain)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 justify-center"
                      >
                        Check on Cart
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {(suggestions.length > 0 || suggestionsLoading) && cleanKeyword && (
            <div className="w-full max-w-full sm:max-w-xl lg:max-w-2xl mt-5 text-left">
              <div
                style={{ animationDelay: "160ms" }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 sm:mb-4 px-0.5 animate-result-entrance"
              >
                <div>
                  <h4 className="font-bold text-sm sm:text-base md:text-lg text-foreground tracking-tight break-words">
                    Alternative Extensions for{" "}
                    <span className="text-primary">"{cleanKeyword}"</span>
                  </h4>
                </div>
              </div>

              {suggestionsLoading && suggestions.length === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
                  {[1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-border bg-background-secondary p-3.5 sm:p-4 space-y-3 animate-pulse"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="h-4 w-24 bg-foreground/10 rounded" />
                        <div className="h-4 w-16 bg-foreground/10 rounded-full" />
                      </div>
                      <div className="pt-2.5 border-t border-border/50">
                        <div className="h-8 w-full bg-foreground/10 rounded-lg" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {suggestions.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
                  {suggestions.map((s, index) => {
                    const avail = s.availability === "available";
                    const unavail = s.availability === "unavailable";
                    const isChecking = !s.checked;

                    return (
                      <div
                        key={s.domain}
                        style={{ animationDelay: `${250 + index * 95}ms` }}
                        className={cn(
                          "group rounded-xl border p-3.5 sm:p-4 flex flex-col justify-between gap-3 sm:gap-3.5 transition-all duration-200 animate-result-entrance",
                          "bg-background-secondary border-border hover:border-primary/50 shadow-2xs hover:shadow-xs",
                          avail && "border-border hover:border-primary/60"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2 min-w-0">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline gap-0.5 overflow-hidden">
                              <span className="font-bold text-sm sm:text-base text-foreground group-hover:text-primary transition-colors truncate">
                                {cleanKeyword}
                              </span>
                              <span className="font-extrabold text-sm sm:text-base text-primary shrink-0">
                                .{s.tld}
                              </span>
                            </div>
                          </div>

                          <div className="shrink-0 ml-1">
                            {avail ? (
                              <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-green-600 dark:text-green-400 bg-green-500/10 border border-green-500/20 px-2 sm:px-2.5 py-0.5 rounded-full transition-all duration-300">
                                Available
                              </span>
                            ) : unavail ? (
                              <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/20 px-2 sm:px-2.5 py-0.5 rounded-full transition-all duration-300">
                                Registered
                              </span>
                            ) : isChecking ? (
                              <span className="text-[10px] sm:text-[11px] text-amber-600 dark:text-amber-400 inline-flex items-center gap-1.5 py-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                                Checking
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="pt-2 sm:pt-2.5 border-t border-border/50 flex items-center">
                          {avail ? (
                            <Button
                              size="sm"
                              variant="primary"
                              href={getRegistrationUrl(s.domain)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full h-8 text-xs font-semibold rounded-lg shadow-2xs transition-all duration-200 justify-center"
                            >
                              Register
                            </Button>
                          ) : unavail ? (
                            <Button
                              size="sm"
                              variant="outline"
                              href={getTransferUrl(s.domain)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full h-8 text-xs font-medium text-foreground-secondary border-border rounded-lg transition-all duration-200 justify-center"
                            >
                              Transfer
                            </Button>
                          ) : isChecking ? (
                            <div className="w-full h-8 flex items-center justify-center text-xs text-foreground-secondary/60 bg-foreground/5 rounded-lg">
                              Checking...
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              href={getRegistrationUrl(s.domain)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full h-8 text-xs font-medium text-foreground-secondary border-border rounded-lg transition-all duration-200 justify-center"
                            >
                              Check on Cart
                            </Button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
