import Container from "@/components/layout/Container";
import Button from "@/components/shared/Button";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import Image from "next/image";

import Features from "./Features";

import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

interface WordpressHeroBanner {
  title?: string | null;
  description?: string | null;
  image_one?: string | null;
  service_item_one?: string | null;
  service_item_two?: string | null;
  service_item_three?: string | null;
  service_item_four?: string | null;
}

export default function Hero({ banner }: { banner?: WordpressHeroBanner }) {
  const heroImage =
    banner?.image_one && !banner.image_one.startsWith("http")
      ? `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${banner.image_one}`
      : banner?.image_one || "/wordpress-hosting/Group 1000002117.png";

  const features = [
    banner?.service_item_one || "Powered by AMD EPYC CPUs and Cloudflare Enterprise",
    banner?.service_item_two || "Free SSL, CDN, Malware Protection and Website Firewall",
    banner?.service_item_three || "Free WP Rocket and Object Cache Pro Plugins (plan dependent)",
    banner?.service_item_four || "24x7 Expert Support & Unlimited Free Migrations",
  ];
  return (
    <BackgroundContainer className="py-6 md:py-16 lg:py-10 xl:py-16 2xl:py-24">
      <Container className="my-0 2xl:my-0">
        <div className="grid items-center lg:grid-cols-[44%_56%]">
          <div className="flex flex-col justify-center">
            <SectionHeading className="mb-2">
              {banner?.title || "Powerful & Secure Hosting for WordPress"}
            </SectionHeading>
            <SectionSubHeading>
              {banner?.description ||
                "Experience blazing-fast load times, enterprise-grade security, and effortless management. Our managed hosting platform for WordPress keeps your site running smoothly while you focus on growing your business."}
            </SectionSubHeading>

            <Features features={features} />

            <Button className="mt-6 md:mt-3 lg:mt-11 xl:mt-14 2xl:mt-22 w-fit self-start" size="custom">
              Get Started
            </Button>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src={heroImage}
              alt={banner?.title || "wordpress-hosting"}
              width={1000}
              height={1000}
              className="
                mt-8 md:mt-12 lg:mt-0
                w-[85%]
                sm:w-[80%]
                md:w-[75%]
                lg:w-[90%]
                xl:w-[85%]
                2xl:w-[80%]
              "
            />
          </div>
        </div>
      </Container>
    </BackgroundContainer>
  );
}
