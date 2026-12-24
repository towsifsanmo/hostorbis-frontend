import Freedom from "@/components/pages/woocommerce/Freedom";
import FreeHosting from "@/components/pages/woocommerce/FreeHosting";
import GetStarted from "@/components/pages/woocommerce/GetStarted";
import WoocommerceHero from "@/components/pages/woocommerce/Hero";
import HostOrbisCanDo from "@/components/pages/woocommerce/HostorbisCanDo";
import MissASale from "@/components/pages/woocommerce/MissASale";
import Plan from "@/components/pages/woocommerce/Plan";
import Review from "@/components/pages/woocommerce/Review";
import SpeedThatSells from "@/components/pages/woocommerce/SpeedThatSells";
import SwitchWithoutStress from "@/components/pages/woocommerce/SwitchWithoutStress";
import Woocommerce from "@/components/pages/woocommerce/Woocommerce";
import Faq from "@/components/shared/Faq";
import { getApi } from "@/lib/apiHandler";
import React from "react";

export default async function page() {
  const res = await getApi("/woocommerce-hosting");
  const data = res?.data?.data;

  return (
    <>
      <WoocommerceHero banner={data?.banner} />
      <Review reviews={data?.reviews ?? []} />
      <Plan hostingPlans={data?.hostingPlans ?? []} />
      <SpeedThatSells item={data?.speed_that_sells?.[0]} />
      <FreeHosting item={data?.worry_free_hosting?.[0]} />
      <MissASale item={data?.never_miss_a_sale?.[0]} />
      <GetStarted />
      <Freedom item={data?.the_freedom_to_build_properly?.[0]} />
      <SwitchWithoutStress item={data?.switch_without_the_stress?.[0]} />
      <Woocommerce items={data?.woocommerce_professionals ?? []} />
      <HostOrbisCanDo />
      <Faq />
    </>
  );
}
