import Hero from "@/components/pages/bdix-vps/Hero";
import OsHostingSection from "@/components/pages/bdix-vps/OsHostingSection";
import Package from "@/components/pages/bdix-vps/Package";
import VideoTutorialSection from "@/components/shared/VideoTutorialSection";
import VPSHostingPlans from "@/components/pages/bdix-vps/VPSHostingPlans";
import WhyChooseUsSection from "@/components/pages/bdix-vps/WhyChooseUsSection";
import Faq from "@/components/shared/Faq";
import { getApi } from "@/lib/apiHandler";
import React from "react";

export default async function page() {
  const res = await getApi("/bdix-vps-server");
  const data = res?.data?.data;
  
  return (
    <>
      <Hero banner={data?.banner} />
      <VPSHostingPlans plans={data?.vpsHostingPlans ?? []} />
      <Package vpsPlans={data?.vpsHostingPlans ?? []} />
      <WhyChooseUsSection data={data?.bdixVpsServer} />
      <VideoTutorialSection
        title={data?.bdixVpsServer?.order_bdix_vps_title}
        subtitle={data?.bdixVpsServer?.order_bdix_vps_subtitle}
        thumbnailUrl={data?.bdixVpsServer?.order_bdix_video_image}
        videoUrl={data?.bdixVpsServer?.order_bdix_video_url}
      />
      <OsHostingSection data={data?.bdixVpsServer} />
      <Faq />
    </>
  );
}
