import ActionForm from "@/components/pages/wordpress-hosting/ActionForm";
import Enterprise from "@/components/pages/wordpress-hosting/Enterprise";
import FeatureSlider from "@/components/pages/wordpress-hosting/FeatureSlider";
import Hero from "@/components/pages/wordpress-hosting/Hero";
import Performance from "@/components/pages/wordpress-hosting/Performance";
import Pricing from "@/components/pages/wordpress-hosting/Pricing";
import Reviews from "@/components/pages/wordpress-hosting/Reviews";
import WordpressManagement from "@/components/pages/wordpress-hosting/WordpressManagement";
import Faq from "@/components/shared/Faq";
import { getApi } from "@/lib/apiHandler";

export default async function page() {
  const res = await getApi("/wordpress-hosting");
  const data = res?.data?.data;
  return (
    <>
      <Hero banner={data?.banner} />
      <Pricing hostingPlans={data?.hostingPlans ?? []} />
      <Performance item={data?.hostOrbis_is_the_fastest_period?.[0]} />
      <Enterprise item={data?.enterprise_level_protection?.[0]} />
      <WordpressManagement item={data?.simple_wordPress_management?.[0]} />
      <FeatureSlider sliders={data?.sliders ?? []} />
      <ActionForm />
      <Reviews reviews={data?.reviews ?? []} />
      <Faq />
    </>
  );
}
