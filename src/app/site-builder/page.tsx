import BuiltInCapabilities from '@/components/pages/site-builder/BuiltInCapabilities'
import BusinessTools from '@/components/pages/site-builder/BusinessTools'
import Features from '@/components/pages/site-builder/Features'
import GrowthTools from '@/components/pages/site-builder/GrowthTools'
import Hero from '@/components/pages/site-builder/Hero'
import Overview from '@/components/pages/site-builder/Overview'
import Plans from '@/components/pages/site-builder/Plans'
import Pricing from '@/components/pages/site-builder/Pricing'
import Steps from '@/components/pages/site-builder/Steps'
import Support from '@/components/pages/site-builder/Support'
import Template from '@/components/pages/site-builder/Template'
import Faq from '@/components/shared/Faq'
import { getApi } from '@/lib/apiHandler'

export default async function page() {
  const res = await getApi("/website-builder-hosting");
  const data = res?.data?.data;
    return (
        <>
            <Hero banner={data?.banner} />
            <Template templates={data?.templates ?? []} />
            <Steps data={data?.three_steps} />
            <Features items={data?.three_steps?.items ?? []} />
            <Pricing hostingPlans={data?.hostingPlans ?? []} />
            <Plans included={data?.included ?? []} />
            <Overview data={data?.everything_you_need} />
            <BuiltInCapabilities
                items={data?.everything_you_need?.items ?? []}
            />
            <GrowthTools data={data?.want_your_website_to_do_more} />
            <BusinessTools
                items={data?.want_your_website_to_do_more?.items ?? []}
            />
            <Support />
            <Faq />
        </>
    )
}
