import type { Metadata } from "next";
import { Inter, Urbanist } from "next/font/google";
import "./globals.css";
import Topbar from "@/components/shared/navbar/Topbar";
import Navbar from "@/components/shared/navbar/Navbar";
import StickyNavbar from "@/components/shared/navbar/StickyNavbar";
import Footer from "@/components/shared/footer/Footer";
import { HomeDiscountPopup } from "@/components/discount-campaign";
import { cn } from "@/lib/utils";
import AOSInit from "@/components/shared/AOSInit";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://hostorbis.com",
  ),
  title: {
    default: "HostOrbis | Fast & Reliable Web Hosting in Bangladesh",
    template: "%s | HostOrbis",
  },
  description:
    "HostOrbis provides high-speed BDIX hosting, WordPress hosting, cPanel hosting, BDIX VPS, and official .BD domain registration with 24/7 expert support.",
  openGraph: {
    type: "website",
    siteName: "HostOrbis",
    title: "HostOrbis | Fast & Reliable Web Hosting in Bangladesh",
    description:
      "High-speed BDIX hosting, WordPress hosting, cPanel hosting, BDIX VPS, and domain registration.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={cn("h-full antialiased", urbanist.variable, inter.variable, "font-sans")}
    >
      <body className="min-h-full inter">
        <StickyNavbar>
          <Topbar />
          <Navbar />
        </StickyNavbar>
        <AOSInit />
        <HomeDiscountPopup variant="variant1" />
        {children}
        <Footer />
      </body>
    </html>
  );
}
