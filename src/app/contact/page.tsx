import Hero from "@/components/pages/contact/Hero";
import ContactSection from "@/components/pages/contact/SendUsMessage";
import Testimonials from "@/components/pages/contact/Testimonials";
import { getApi } from "@/lib/apiHandler";

export default async function ContactPage() {
  const res = await getApi("/contacts");
  const data = res?.data?.data;

  return (
    <>
      <Hero banner={data?.banner} contacts={data?.contacts} />
      <ContactSection />
      <Testimonials testimonials={data?.testimonials ?? []} />
    </>
  );
}
