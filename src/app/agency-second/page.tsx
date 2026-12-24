import AgencyBenefits from "@/components/pages/agency-second/AgencyBenefits";
import AgencyBlogs from "@/components/pages/agency-second/AgencyBlogs";
import AgencySecondHero from "@/components/pages/agency-second/AgencySecondHero";
import OurProducts from "@/components/pages/agency-second/OurProducts";
import PartnershipSection from "@/components/pages/agency-second/PartnershipSection";
import ToolSection from "@/components/pages/agency-second/ToolSection";
import Trusted from "@/components/pages/agency-second/Trusted";
import WhoThisIsFor from "@/components/pages/agency-second/WhoThisIsFor";
import Faq from "@/components/shared/Faq";
import { getApi } from "@/lib/apiHandler";
import React from "react";

export default async function AgencySecond() {
  const res = await getApi("/agency/enterprise");
  const data = res?.data?.data;

  return (
    <>
      <AgencySecondHero
        banner={data?.banner}
        events={data?.agency_community_event ?? []}
      />
      <WhoThisIsFor items={data?.who_this_is_for ?? []} />
      <AgencyBenefits items={data?.benefits_for_your_agency ?? []} />
      <OurProducts blogs={data?.blogs ?? []} />
      <PartnershipSection items={data?.partnership_built_to_grow ?? []} />
      <ToolSection items={data?.the_tools_to_run_client_work ?? []} />
      <Trusted reviews={data?.reviews ?? []} />
      <Faq />
    </>
  );
};

