import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Strips trailing `.00` (or `.0`) from numeric price/discount strings so whole
 * numbers never display `.00` while preserving non-zero decimals.
 */
export function formatCleanNumber(
  value: string | number | null | undefined,
): string {
  if (value === null || value === undefined) return "";
  const str = String(value).trim();
  if (!str) return "";
  return str.replace(/\.0+$/, "");
}
