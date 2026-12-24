import React from "react";
import type { Metadata } from "next";
import Banner from "@/components/shared/DomainBanner";
import Help from "@/components/pages/dot-bd-domain/Help";
import Faq from "@/components/shared/Faq";
import PopularDomain from "@/components/shared/PopularDomainSection";
import Package from "@/components/pages/dot-bd-domain/Package";
import WhyChooseUs from "@/components/pages/dot-bd-domain/WhyChooseUs";
import VideoTutorialSection from "@/components/shared/VideoTutorialSection";
import BdDocumentGuide from "@/components/pages/dot-bd-domain/BdDocumentGuide";
import { getApi } from "@/lib/apiHandler";

export const metadata: Metadata = {
  title: "Official .BD Domain Registration in Bangladesh | HostOrbis",
  description:
    "Register official .com.bd, .net.bd, .org.bd domains in Bangladesh. Fast BTCL verification assistance, automated DNS management, and 24/7 expert support.",
};

export default async function DotBdDomainPage() {


  const res = await getApi("/dot-bd-domain");
  const data = res?.data?.data;


  return (
    <main className="w-full">
      <Banner datas={data?.banner} domainPrices={data?.domain_prices ?? []} />
      <PopularDomain domains={data?.popolar_domains ?? []} className="py-28" />
      <Help />
      <Package domains={data?.perfect_domains ?? []} />
      {/* <BdDocumentGuide /> */}
      <WhyChooseUs items={data?.best_choice_domains ?? []} />
      <VideoTutorialSection
        title={data?.instraction?.title}
        subtitle={data?.instraction?.subtitle}
        thumbnailUrl={data?.instraction?.thumbnail}
        videoUrl={data?.instraction?.url}
      />

      <Faq />
    </main>
  );
}
