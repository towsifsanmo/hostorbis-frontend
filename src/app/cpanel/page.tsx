import CpanelAdvanceFeature from "@/components/pages/cpanel/CpanelAdvanceFeature";
import CpanelFeatured from "@/components/pages/cpanel/CpanelFeatured";
import CpanelHero from "@/components/pages/cpanel/CpanelHero";
import CpanelItems from "@/components/pages/cpanel/CpanelItems";
import CpanelMigrate from "@/components/pages/cpanel/CpanelMigrate";
import CpanelPerfectHosting from "@/components/pages/cpanel/CpanelPerfectHosting";
import CpanelPricing from "@/components/pages/cpanel/CpanelPricing";
import CpanelWhyHostorbis from "@/components/pages/cpanel/CpanelWhyHostorbis";
import Support from "@/components/pages/cpanel/Support";
import Faq from "@/components/shared/Faq";
import { getApi } from "@/lib/apiHandler";
import React from "react";

export default async function page() {
  const res = await getApi("/cpanel-hosting");
  const data = res?.data?.data;
  return (
    <>
      <CpanelHero banner={data?.banner} />
      <CpanelPricing hostingPlans={data?.hostingPlans ?? []} />
      <CpanelFeatured
        sliders={data?.features_and_benefits_sliders ?? []}
      />
      <CpanelAdvanceFeature items={data?.advanced_features ?? []} />
      <CpanelWhyHostorbis
        sliders={data?.why_hostOrbis_sliders ?? []}
      />
      <CpanelMigrate data={data?.cpanelHosting} />
      <CpanelItems sponsors={data?.sponsors ?? []} />
      <CpanelPerfectHosting perfectHostings={data?.perfectHostings ?? []} />
      <Support data={data?.cpanelHosting} />
      <Faq />
    </>
  );
};

