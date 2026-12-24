import React from "react";
import type { Metadata } from "next";
import BdDocumentGuide from "@/components/pages/dot-bd-domain/BdDocumentGuide";

export const metadata: Metadata = {
  title: "কোন .BD ডোমেইনের জন্য কোন ডকুমেন্ট দরকার? সম্পূর্ণ গাইডলাইন | HostOrbis",
  description:
    "বাংলাদেশে .BD ডোমেইন রেজিস্ট্রেশন করার সময় কোন ডোমেইনের জন্য কোন ডকুমেন্ট দরকার তার সম্পূর্ণ গাইডলাইন। BTCL নিয়মানুযায়ী প্রয়োজনীয় ডকুমেন্টস ও অথরাইজেশন লেটার ডাউনলোড করুন।",
};

export default function DotBdDocumentsPage() {
  return (
    <main className="min-h-screen bg-background">
      <BdDocumentGuide />
    </main>
  );
}
