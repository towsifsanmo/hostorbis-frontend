"use client";

import React, { useState } from "react";
import Container from "@/components/layout/Container";
import { FiDownload, FiAlertTriangle, FiCheckCircle } from "react-icons/fi";

const DOWNLOAD_FILES = {
  2: {
    url: "/documents/Sample-Authorisation-Letter 2nd.pdf",
    name: "Sample-Authorisation-Letter.pdf",
  },
  3: {
    url: "/documents/Sample-Authorisation-Letter 3rd.pdf",
    name: "Sample-Authorisation-Letter.pdf",
  },
  4: {
    url: "/documents/Sample-Authorisation-Letter 4th.pdf",
    name: "Sample-Authorisation-Letter.pdf",
  },
  5: {
    url: "/documents/Sample-Authorisation-Letter 5th.pdf",
    name: "Sample-Authorisation-Letter.pdf",
  },
  13: {
    url: "/documents/Sample-Authorisation-Letter 13th.pdf",
    name: "Sample-Authorisation-Letter.pdf",
  },
  14: {
    url: "/documents/Sample-Authorisation-Letter 14th.pdf",
    name: "Sample-Authorisation-Letter.pdf",
  },
};

export default function BdDocumentGuide() {
  const [downloadNotification, setDownloadNotification] = useState<string | null>(null);

  const handleDownload = () => {
    setTimeout(() => {
      setDownloadNotification(null);
    }, 4000);
  };

  return (
    <article className="w-full bg-background text-foreground py-10 sm:py-14 md:py-16 lg:py-20">
      <Container className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        {downloadNotification && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-primary text-white px-5 py-3 rounded-lg shadow-xl animate-fade-in text-sm">
            <FiCheckCircle className="text-lg flex-shrink-0" />
            <span>{downloadNotification}</span>
          </div>
        )}

        <header className="mb-8 md:mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-extrabold text-foreground leading-[1.3] tracking-tight">
            কোন .BD ডোমেইনের জন্য কোন ডকুমেন্ট দরকার? সম্পূর্ণ গাইডলাইন
          </h1>

          <div className="mt-5 sm:mt-6 space-y-4 text-foreground/90 text-sm sm:text-base md:text-[17px] leading-relaxed">
            <p>
              বাংলাদেশে <strong className="font-bold text-foreground">.BD ডোমেইন</strong> রেজিস্ট্রেশন করার সময় কোন এক্সটেনশনের জন্য কোন ডকুমেন্ট দরকার এই
              বিষয়টি সঠিকভাবে জানা প্রয়োজন। <strong className="font-bold text-foreground">BTCL</strong>-এর অফিসিয়াল গাইডলাইন অনুযায়ী প্রতিটি এক্সটেনশনের
              ডকুমেন্টস আলাদা, তাই ভুল তথ্যের জন্য ডোমেইন আবেদন রিজেক্ট হওয়ার সম্ভাবনা থাকে।
            </p>

            <p>
              এই গাইডে আমরা জানবো <strong className="font-bold text-foreground">.BD, .COM.BD, .NET.BD, .ORG.BD, .EDU.BD, .MIL.BD</strong> সহ সব ডোমেইনের জন্য
              কোন ডকুমেন্ট প্রয়োজন, কারা আবেদন করতে পারে, আর কোন ক্ষেত্রে কোন কাগজ বাধ্যতামূলক।
            </p>
          </div>

          <div className="mt-6 p-4 sm:p-5 rounded-lg border border-primary/20 bg-primary/[0.04] dark:bg-primary/[0.08] text-sm sm:text-base leading-relaxed">
            <div className="flex flex-col sm:items-center gap-2">
              <span className="text-foreground/90 font-medium">ডকুমেন্ট গুলা অবশ্যই সাপোর্ট টিকেট এর মাধ্যমে সাবমিট করতে হবেঃ</span>
              <a
                href="http://www.hostorbis.com/submit-ticket.php?step=7&deptid=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-bold inline-flex items-center gap-1.5 break-all"
              >
                <span>সাপোর্ট টিকিট</span>
                <span className="text-xs text-foreground-secondary font-normal">( http://www.hostorbis.com/submit-ticket.php?step=7&deptid=1 )</span>
              </a>
            </div>
          </div>
        </header>

        <section className="mb-10 sm:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-[26px] font-bold text-foreground leading-snug">
            .BD ডোমেইন রেজিস্ট্রেশনের জন্য প্রয়োজনীয় ডকুমেন্ট (ডোমেইন-টাইপ অনুযায়ী)
          </h2>
          <p className="mt-2 text-foreground-secondary text-sm sm:text-base leading-relaxed">
            নিচে তালিকা অনুযায়ী প্রতিটি .BD এক্সটেনশন অনুযায়ী প্রয়োজনীয় ডকুমেন্টস আলাদা করে দেওয়া হলো:
          </p>
        </section>

        <div className="space-y-8 sm:space-y-10">
          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">১. .BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">সাধারণ ব্যক্তি বা যেকোনো প্রতিষ্ঠান রেজিস্ট্রেশন করতে পারে</p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm sm:text-base text-foreground/90">
                <li>ন্যাশনাল আইডি ও পাসপোর্ট (যেকোনো একটি) দিলেই পাওয়া যাবে</li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">২. .COM.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">যেকোনো ব্যবসা প্রতিষ্ঠান, ব্র্যান্ড, কোম্পানির জন্য সবচেয়ে জনপ্রিয় এক্সটেনশন</p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>বৈধ যেকোন ট্রেড লাইসেন্স বা TIN সার্টিফিকেট বা ভ্যাট সার্টিফিকেট, বা ইনকরপোরেশন সার্টিফিকেট বা সরকারী যেকোন সার্টিফিকেট</li>
                <li>প্রতিষ্ঠানের মালিক বা প্রতিনিধির NID</li>
                <li className="leading-relaxed">
                  <span>প্রতিষ্ঠানের নামের সাথে ডোমেইনের নামের মিল না থাকলে ও অন্য কোন প্রতিনিধির নামে ডোমেইন নিলে অথরাইজেশন লেটার - </span>
                  <a
                    href={DOWNLOAD_FILES[2].url}
                    download={DOWNLOAD_FILES[2].name}
                    onClick={handleDownload}
                    className="text-primary hover:underline font-semibold inline-flex items-center gap-1 transition-colors"
                    title="ডাউনলোড করতে ক্লিক করুন"
                  >
                    <span>ডাউনলোড স্যাম্পল অথরাইজেশন ক্লিক করুন এখানে</span>
                    <FiDownload className="text-xs shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">৩. .NET.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">
              আইটি প্রতিষ্ঠান, ইন্টারনেট সার্ভিস প্রোভাইডার, নেটওয়ার্ক কোম্পানি সাধারণত ব্যবহার করে থাকে
            </p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>বৈধ যেকোন ট্রেড লাইসেন্স বা TIN সার্টিফিকেট বা ভ্যাট সার্টিফিকেট, বা ইনকরপোরেশন সার্টিফিকেট বা সরকারী যেকোন সার্টিফিকেট</li>
                <li>প্রতিষ্ঠানের মালিক বা প্রতিনিধির NID</li>
                <li className="leading-relaxed">
                  <span>প্রতিষ্ঠানের নামের সাথে ডোমেইনের নামের মিল না থাকলে ও অন্য কোন প্রতিনিধির নামে ডোমেইন নিলে অথরাইজেশন লেটার - </span>
                  <a
                    href={DOWNLOAD_FILES[3].url}
                    download={DOWNLOAD_FILES[3].name}
                    onClick={handleDownload}
                    className="text-primary hover:underline font-semibold inline-flex items-center gap-1 transition-colors"
                    title="ডাউনলোড করতে ক্লিক করুন"
                  >
                    <span>ডাউনলোড স্যাম্পল অথরাইজেশন ক্লিক করুন এখানে</span>
                    <FiDownload className="text-xs shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* ৪. .ORG.BD ডোমেইন */}
          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">৪. .ORG.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">অলাভজনক প্রতিষ্ঠান, ফাউন্ডেশন, এনজিও বা ট্রাস্ট-এর জন্য</p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>
                  NGO Affairs Bureau / Society Registration Certificate বা বৈধ যেকোন ট্রেড লাইসেন্স বা TIN সার্টিফিকেট বা ভ্যাট সার্টিফিকেট, বা ইনকরপোরেশন
                  সার্টিফিকেট বা সরকারী যেকোন সার্টিফিকেট
                </li>
                <li className="leading-relaxed">
                  <span>প্রতিষ্ঠানের নামের সাথে ডোমেইনের নামের মিল না থাকলে ও অন্য কোন প্রতিনিধির নামে ডোমেইন নিলে অথরাইজেশন লেটার - </span>
                  <a
                    href={DOWNLOAD_FILES[3].url}
                    download={DOWNLOAD_FILES[3].name}
                    onClick={handleDownload}
                    className="text-primary hover:underline font-semibold inline-flex items-center gap-1 transition-colors"
                    title="ডাউনলোড করতে ক্লিক করুন"
                  >
                    <span>ডাউনলোড স্যাম্পল অথরাইজেশন ক্লিক করুন এখানে</span>
                    <FiDownload className="text-xs shrink-0" />
                  </a>
                </li>
                <li>দায়িত্বপ্রাপ্ত ব্যক্তির NID</li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">৫. .EDU.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">যে কোন স্কুল, কলেজ, মাদ্রাসা, ইন্সটিটিউট, বিশ্ববিদ্যালয়ের জন্য ব্যবহার করা হয়</p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>
                  শিক্ষা মন্ত্রণালয় / বোর্ড / UGC অনুমোদনপত্র বা বৈধ যেকোন ট্রেড লাইসেন্স বা TIN সার্টিফিকেট বা ভ্যাট সার্টিফিকেট, বা ইনকরপোরেশন সার্টিফিকেট বা
                  সরকারী যেকোন সার্টিফিকেট
                </li>
                <li className="leading-relaxed">
                  <span>প্রতিষ্ঠানের নামের সাথে ডোমেইনের নামের মিল না থাকলে ও অন্য কোন প্রতিনিধির নামে ডোমেইন নিলে অথরাইজেশন লেটার - </span>
                  <a
                    href={DOWNLOAD_FILES[5].url}
                    download={DOWNLOAD_FILES[5].name}
                    onClick={handleDownload}
                    className="text-primary hover:underline font-semibold inline-flex items-center gap-1 transition-colors"
                    title="ডাউনলোড করতে ক্লিক করুন"
                  >
                    <span>ডাউনলোড স্যাম্পল অথরাইজেশন ক্লিক করুন এখানে</span>
                    <FiDownload className="text-xs shrink-0" />
                  </a>
                </li>
                <li>দায়িত্বপ্রাপ্ত ব্যক্তির NID</li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">৬. .AC.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">একাডেমিক রিসার্চ প্রতিষ্ঠান বা উচ্চশিক্ষা সম্পর্কিত সংস্থার</p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>সরকার বা UGC রিকগনিশন সংক্রান্ত ডকুমেন্ট (অবশ্যই লাগবে)</li>
                <li>বৈধ যেকোন ট্রেড লাইসেন্স বা TIN সার্টিফিকেট বা ভ্যাট সার্টিফিকেট, বা ইনকরপোরেশন সার্টিফিকেট বা সরকারী যেকোন সার্টিফিকেট</li>
                <li>দায়িত্বপ্রাপ্ত ব্যক্তির NID</li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">৭. .GOV.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">সরকারি সংস্থা, সরকারি দপ্তর, মন্ত্রণালয় ও অধিদপ্তরের জন্য</p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>সরকারি দপ্তরের অফিসিয়াল অনুমোদনপত্র</li>
                <li>সংশ্লিষ্ট প্রতিষ্ঠানের লেটারহেডে আবেদন</li>
                <li>কর্মকর্তার NID</li>
                <li>GO Letter / Office Order কপি</li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">৮. .MIL.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">
              সেনাবাহিনী, নৌবাহিনী, বিমানবাহিনী ও প্রতিরক্ষা মন্ত্রণালয়ের অধীন প্রতিষ্ঠানের জন্য
            </p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>প্রতিরক্ষা মন্ত্রণালয় বা সংশ্লিষ্ট বাহিনীর অনুমোদনপত্র</li>
                <li>দায়িত্বশীল কর্মকর্তার অফিসিয়াল ID</li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">৯. .INFO.BD ডোমেইন</h3>
            <p className="text-sm sm:text-base text-foreground-secondary mt-1">নিউজ পোর্টাল, পাবলিক ইনফো সাইট, ব্লগের জন্য বিষয়ভিত্তিক</p>

            <div className="mt-3.5">
              <h4 className="font-bold text-sm sm:text-base text-foreground">প্রয়োজনীয় ডকুমেন্ট:</h4>
              <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
                <li>ন্যাশনাল আইডি ও পাসপোর্ট (যেকোনো একটি) দিলেই পাওয়া যাবে</li>
              </ul>
            </div>
          </div>

          <div className="border-b border-border/70 pb-6 sm:pb-7">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">10. .id.BD</h3>
            <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm sm:text-base text-foreground/90">
              <li>পারসোনাল আইডেন্টিটি ডোমেইন</li>
              <li>প্রযোজ্য: কেবল NID</li>
            </ul>
          </div>

          <div className="border-b border-border/70 pb-6 sm:pb-7">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">11. .ai.BD</h3>
            <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm sm:text-base text-foreground/90">
              <li>AI বা প্রযুক্তিগত ব্যবহার</li>
              <li>প্রযোজ্য: কেবল NID</li>
            </ul>
          </div>

          <div className="border-b border-border/70 pb-6 sm:pb-7">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">12. .বাংলা</h3>
            <ul className="mt-2 space-y-1.5 list-disc pl-5 text-sm sm:text-base text-foreground/90">
              <li>বাংলা স্ক্রিপ্ট ডোমেইন</li>
              <li>প্রযোজ্য: কেবল NID</li>
            </ul>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">13. .sch.BD</h3>
            <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
              <li>স্কুল (ছোটদের শিক্ষার জন্য)</li>
              <li>প্রয়োজন: শিক্ষা মন্ত্রণালয়/বোর্ড/UGC অনুমোদন বা ট্রেড লাইসেন্স/ TIN/ ইনকরপোরেশন</li>
              <li className="leading-relaxed">
                <span>দায়িত্বপ্রাপ্ত ব্যক্তির NID। নাম না মিললে অথরাইজেশন লেটার - </span>
                <a
                  href={DOWNLOAD_FILES[13].url}
                  download={DOWNLOAD_FILES[13].name}
                  onClick={handleDownload}
                  className="text-primary hover:underline font-semibold inline-flex items-center gap-1 transition-colors"
                  title="ডাউনলোড করতে ক্লিক করুন"
                >
                  <span>ডাউনলোড স্যাম্পল অথরাইজেশন ক্লিক করুন এখানে</span>
                  <FiDownload className="text-xs shrink-0" />
                </a>
              </li>
            </ul>
          </div>

          <div className="border-b border-border/70 pb-7 sm:pb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">14. .tv.BD</h3>
            <ul className="mt-2 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
              <li>ব্রডকাস্টিং বা টিভি চ্যানেল ও সংশ্লিষ্ট</li>
              <li>প্রয়োজন: ট্রেড লাইসেন্স/ TIN/ ইনকরপোরেশন</li>
              <li className="leading-relaxed">
                <span>দায়িত্বপ্রাপ্ত প্রতিনিধির NID। নাম না মিললে অথরাইজেশন লেটার - </span>
                <a
                  href={DOWNLOAD_FILES[14].url}
                  download={DOWNLOAD_FILES[14].name}
                  onClick={handleDownload}
                  className="text-primary hover:underline font-semibold inline-flex items-center gap-1 transition-colors"
                  title="ডাউনলোড করতে ক্লিক করুন"
                >
                  <span>ডাউনলোড স্যাম্পল অথরাইজেশন ক্লিক করুন এখানে</span>
                  <FiDownload className="text-xs shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <section className="mt-12 sm:mt-16 pt-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">কেন সঠিক ডকুমেন্ট দেওয়া জরুরি?</h2>
          <p className="mt-2 text-base text-foreground/90 font-medium">সঠিক ডকুমেন্ট জমা না দিলে:</p>

          <ul className="mt-3 space-y-2 list-disc pl-5 text-sm sm:text-base text-foreground/90">
            <li>আবেদন রিজেক্ট হতে পারে</li>
            <li>ভেরিফিকেশন দেরিতে হতে পারে</li>
            <li>ডোমেইন সাসপেন্ড হয়ে যেতে পারে</li>
          </ul>

          <div className="mt-8 pt-6 border-t border-border flex items-start sm:items-center gap-3 text-sm sm:text-base text-foreground/90 font-medium">
            <FiAlertTriangle className="text-primary text-xl flex-shrink-0 mt-0.5 sm:mt-0" />
            <p>
              <strong className="text-primary font-bold">BTCL</strong> খুব নিখুঁতভাবে ডকুমেন্ট যাচাই করে, তাই প্রতিটি এক্সটেনশনের জন্য সঠিক ডকুমেন্ট সাবমিট
              করুন।
            </p>
          </div>
        </section>
      </Container>
    </article>
  );
}
