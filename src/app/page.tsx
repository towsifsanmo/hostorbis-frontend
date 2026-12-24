import Applications from "@/components/pages/home/Applications";
import Choose from "@/components/pages/home/Choose";
import Hero from "@/components/pages/home/Hero";
import HostingGrowth from "@/components/pages/home/HostingGrowth";
import Items from "@/components/pages/home/Items";
import Location from "@/components/pages/home/Location";
import Pricing from "@/components/pages/home/Pricing";
import Review from "@/components/pages/home/Review";
import Services from "@/components/pages/home/Services";
import Thinking from "@/components/pages/home/Thinking";
import WeOffer from "@/components/pages/home/WeOffer";
import BlogDetails from "@/components/shared/BlogDetails";
import Faq from "@/components/shared/Faq";
import { HomeDiscountPopup } from "@/components/discount-campaign";
import { getApi } from "@/lib/apiHandler";

export default async function Home() {
    const res = await getApi("/home");
    const data= res?.data?.data;
  return (
    <main>
      {/* <HomeDiscountPopup variant="variant1" /> */}
      {/* <HomeDiscountPopup variant="variant2" /> */}
      <Hero bannerData={data?.banner}/>
      <Services hostingcategories={data?.hostingcategories} domainBadge ={data?.domain_prices}/>
      <HostingGrowth blogs={data?.blogs}/>
      <Pricing prices={data?.hosting_plans}/>
      <Review reviews={data?.reviews}/>
      <Items sponsors={data?.sponsors} />
      <Thinking thinkingSwitch={data?.thinking_switch} />
      <WeOffer
        heading={data?.whats_we_offer_heading}
        items={data?.what_we_offers}
      />
      <Choose
        heading={data?.why_choose_hostorbis}
        items={data?.whyChooseHostOrbis}
      />
      <Applications thinkingSwitch={data?.thinking_switch} />
      <Location thinkingSwitch={data?.thinking_switch} />
      <Faq faqs={data?.faqs ?? []} />
    </main>
  );
}
