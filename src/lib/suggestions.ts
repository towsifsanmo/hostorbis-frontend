// Popular domain name suggestion keywords — mix of trending, brandable, and common terms
export const POPULAR_KEYWORDS = [
  // Tech / startup vibes
  "tech", "cloud", "data", "ai", "app", "dev", "code", "digital",
  "smart", "next", "nova", "peak", "core", "flow", "sync", "loop",
  // Business / professional
  "global", "prime", "elite", "pro", "works", "group", "labs", "hub",
  "studio", "agency", "consult", "capital", "ventures", "partners",
  // Action / modern
  "go", "get", "try", "use", "find", "pick", "boost", "rise", "jump",
  "drive", "shift", "launch", "build", "create", "grow", "scale",
  // Common dictionary words (short, brandable)
  "blue", "red", "green", "fast", "bright", "sharp", "clear", "pure",
  "fresh", "bold", "true", "real", "easy", "safe", "quick", "simple",
  // Bangladesh-relevant
  "bd", "bangla", "deshi", "nodi", "pakshir", "shop", "biz", "info",
  "online", "website", "portal", "news", "blog", "media", "store",
];

// Must-show TLDs (most popular, high-value)
export const POPULAR_TLDS = [
  "com", "net", "org", "io", "co", "xyz", "shop", "site", "online",
  "bd", "com.bd", "net.bd", "org.bd", "info.bd",
];

/** Generate suggestion combos: keyword + tld */
export function generateSuggestions(count: number): string[] {
  const results: string[] = [];
  const seen = new Set<string>();

  // Prefer "keyword + .com" combos first (most natural)
  for (const kw of POPULAR_KEYWORDS) {
    for (const tld of POPULAR_TLDS) {
      const domain = `${kw.trim()}.${tld}`;
      if (!seen.has(domain)) {
        seen.add(domain);
        results.push(domain);
      }
      if (results.length >= count) return results;
    }
  }

  // Fallback: random two-word combos if we still need more
  const adjectives = ["quick", "easy", "smart", "fast", "bright", "clear", "pure", "fresh", "bold", "true"];
  const nouns = ["flow", "sync", "hub", "lab", "box", "zone", "point", "base", "core", "link"];
  for (let i = 0; i < adjectives.length && results.length < count; i++) {
    for (let j = 0; j < nouns.length && results.length < count; j++) {
      const domain = `${adjectives[i]}${nouns[j]}.com`;
      if (!seen.has(domain)) {
        seen.add(domain);
        results.push(domain);
      }
    }
  }

  return results;
}
