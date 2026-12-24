import AwsomeFeatures from '@/components/pages/bdix/AwsomeFeatures'
import Banner from '@/components/pages/bdix/Banner'
import BDIXPricing from '@/components/pages/bdix/BDIXPricing'
import Famus from '@/components/pages/bdix/Famus'
import FastLoad from '@/components/pages/bdix/FastLoad'
import WhyChoose from '@/components/pages/bdix/WhyChoose'
import Faq from '@/components/shared/Faq'
import { getApi } from '@/lib/apiHandler'
import React from 'react'

export default async function page() {

    const res = await getApi("/bdix-share-host");
    const data = res?.data?.data;


  return (
    <>
      <Banner banner={data?.banner} />
      <WhyChoose items={data?.choose_the_perfect_hosting ?? []} />
      <BDIXPricing hostingPlans={data?.hostingPlans ?? []} />
      <Famus items={data?.elevate_your_hosting ?? []} />
      <AwsomeFeatures/>
      <FastLoad/>
      <Faq/>
    </>
  )
}
