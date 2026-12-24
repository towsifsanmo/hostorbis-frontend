import CloudTechnology from '@/components/pages/bdix-reseller/CloudTechnology'
import Control from '@/components/pages/bdix-reseller/Control'
import Features from '@/components/pages/bdix-reseller/Features'
import Hero from '@/components/pages/bdix-reseller/Hero'
import Pricing from '@/components/pages/bdix-reseller/Pricing'
import Faq from '@/components/shared/Faq'
import { getApi } from '@/lib/apiHandler'

export default async function page() {
      const res = await getApi("/bdix-reseller");
      const data = res?.data?.data;
    return (
        <div >
            <Hero banner={data?.banner} />
            <Pricing hostingPlans={data?.hostingPlans ?? []} />
            <Features hostingFeatures={data?.hostingFeatures ?? []} />
            <Control data={data?.bdixReseller} />
            <CloudTechnology data={data?.bdixReseller} />
            <Faq />
        </div>
    )
}
