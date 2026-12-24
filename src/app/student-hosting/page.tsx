import Banner from "@/components/pages/student-hosting/Banner";
import Benefit from "@/components/pages/student-hosting/Benefit";
import Help from "@/components/pages/student-hosting/Help";
import StudentPricing from "@/components/pages/student-hosting/StudentPricing";
import Faq from "@/components/shared/Faq";
import { getApi } from "@/lib/apiHandler";
import React from "react";

export default async function page() {
  
  const res = await getApi("/student-hosting");
  const data = res?.data?.data;

  return (
    <>
      <Banner banner={data?.banner} />
      <StudentPricing hostingPlans={data?.hostingPlans ?? []} />
      <Benefit items={data?.student_hostings ?? []} />
      <Help />
      <Faq />
    </>
  );
}
