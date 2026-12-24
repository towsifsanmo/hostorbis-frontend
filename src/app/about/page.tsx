import React from "react";

import Hero from "@/components/pages/about/Hero";
import Mission from "@/components/pages/about/Mission";
import Solutions from "@/components/pages/about/Solutions";
import ListenToPeople from "@/components/pages/about/ListenToPeople";
import Support from "@/components/pages/about/Support";
import { getApi } from "@/lib/apiHandler";

export default async function AboutPage() {
  const res = await getApi("/about");
  const data = res?.data?.data;

  return (
    <>
      <Hero banner={data?.banner} topFeatures={data?.topFeatures} />
      <Mission
        reliableDomainHosting={data?.reliable_domain_hosting}
        mission={data?.mission}
        vision={data?.vision}
      />
      <Solutions solutions={data?.solutions} />
      <ListenToPeople carousels={data?.carousels} />
      <Support />
    </>
  );
}
