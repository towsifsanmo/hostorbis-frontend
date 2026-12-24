import AlongSide from "@/components/pages/agency/AlongSide";
import Hero from "@/components/pages/agency/Hero";
import SuccessPilotCommunity from "@/components/pages/agency/SuccessPilotCommunity";
import Weknow from "@/components/pages/agency/WeKnow";
import HostingGrowth from "@/components/pages/home/HostingGrowth";
import { getApi } from "@/lib/apiHandler";
import React from "react";

export default async function AgencySolution() {
  const res = await getApi("/agency/soluation");
  const data = res?.data?.data;

  return (
    <>
      <Hero banner={data?.banner} />
      <Weknow solution={data?.agencySoluation} />
      <AlongSide solution={data?.agencySoluation} />
      <SuccessPilotCommunity />
      <HostingGrowth blogs={data?.blogs ?? []} />
    </>
  );
}
