import { NextRequest, NextResponse } from "next/server";
import net from "net";
import { findWhoisForTld, extractTld } from "@/lib/whois-config";

export const runtime = "nodejs";

const SOCKET_TIMEOUT = 8000; // ms

function queryWhoisSocket(
  host: string,
  port: number,
  domain: string,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection(port, host);
    let data = "";
    let settled = false;

    const cleanup = (err?: Error) => {
      if (!settled) {
        settled = true;
        socket.destroy();
        if (err) reject(err);
        else resolve(data);
      }
    };

    socket.on("error", (e) => cleanup(e));
    socket.on("timeout", () => cleanup(new Error("WHOIS timeout")));
    socket.on("data", (chunk) => {
      data += chunk.toString();
    });
    socket.on("close", () => cleanup());

    socket.setTimeout(SOCKET_TIMEOUT);
    socket.write(domain + "\r\n");
  });
}

function queryWhoisHttp(url: string, domain: string): Promise<string> {
  return fetch(url + encodeURIComponent(domain), {
    signal: AbortSignal.timeout(8000),
  }).then((r) => r.text());
}

function parseAvailability(
  whoisText: string,
  availableMarker: string,
): "available" | "unavailable" | "unknown" {
  const haystack = whoisText.toLowerCase();
  const needle = availableMarker.toLowerCase();

  // Special-case markers that use different formatting
  if (availableMarker === "---1:" && whoisText.includes("---1:"))
    return "available";
  if (availableMarker === "---Available" && whoisText.includes("---Available"))
    return "available";
  if (availableMarker === "---Not found" && whoisText.includes("---Not found"))
    return "available";

  // If the "available" marker is found → domain is free
  if (haystack.includes(needle)) return "available";

  // If we see registration data (date, registrar, status), domain is taken
  const registrationSignals = [
    "registered on",
    "registrar:",
    "expiry date",
    "status:",
    "name server",
    "nameserver",
    " registrant",
    "registrable",
  ];
  for (const sig of registrationSignals) {
    if (haystack.includes(sig)) return "unavailable";
  }

  // Empty or near-empty response with no marker → assume available (some registries)
  if (whoisText.trim().length < 60) return "available";

  return "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const domain = body?.domain;

    if (!domain || typeof domain !== "string") {
      return NextResponse.json({ error: "Domain required" }, { status: 400 });
    }

    const clean = domain.trim().toLowerCase();
    if (!clean.includes(".")) {
      return NextResponse.json(
        { error: "Domain must contain a TLD (e.g. .com, .net)" },
        { status: 400 },
      );
    }

    const tld = extractTld(clean);
    if (!tld) {
      return NextResponse.json(
        { error: "Could not determine TLD" },
        { status: 400 },
      );
    }

    const entry = findWhoisForTld(tld);
    if (!entry) {
      return NextResponse.json({
        domain: clean,
        tld,
        availability: "unknown",
        message: `No WHOIS config for .${tld}`,
      });
    }

    let whoisText = "";
    let source: "socket" | "http" | "error" = "error";

    try {
      if (entry.uri.startsWith("socket://")) {
        let host = entry.uri.replace("socket://", "");
        let port = 43;
        const portMatch = host.match(/:(\d+)$/);

        if (portMatch) {
          port = parseInt(portMatch[1], 10);
          host = host.slice(0, -portMatch[0].length);
        }
        whoisText = await queryWhoisSocket(host, port, clean);
        source = "socket";
      } else if (
        entry.uri.startsWith("http://") ||
        entry.uri.startsWith("https://")
      ) {
        whoisText = await queryWhoisHttp(entry.uri, clean);
        source = "http";
      } else {
        return NextResponse.json(
          { error: "Unknown URI scheme" },
          { status: 400 },
        );
      }
    } catch (err: any) {
      return NextResponse.json(
        {
          domain: clean,
          tld,
          availability: "unknown",
          message: `WHOIS query failed: ${err.message || "unknown error"}`,
        },
        { status: 502 },
      );
    }

    const availability = parseAvailability(whoisText, entry.available);

    return NextResponse.json({
      domain: clean,
      tld,
      availability,
      source,
      whoisSnippet: whoisText.slice(0, 500),
      availableMarker: entry.available,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Internal server error" },
      { status: 500 },
    );
  }
}
