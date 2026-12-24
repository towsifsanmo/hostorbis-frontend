import React from "react";
import Container from "../../layout/Container";
import choosebg from "@/assets/bdix-vps/Choose-Hostorbis.png";
import choosebgdark from "@/assets/bdix-vps/Choose-Hostorbisdark.png";
import SectionHeading from "../../shared/typography/SectionHeading";
import SectionSubHeading from "../../shared/typography/SectionSubHeading";
import Image from "next/image";
import smallLogo from "@/assets/bdix-vps/smallLgo.png";

const features = [
  {
    number: "01",
    title: "Optimized for Developers",
    description:
      "Our VPS plans provide a developer-centric setup with powerful tools and full access, allowing you to customize and optimize your server environment with ease.",
  },
  {
    number: "02",
    title: "Solid State Drives (SSD)",
    description: "Experience faster data access and improved reliability with high-performance SSD storage included in every plan.",
  },
  {
    number: "03",
    title: "Comprehensive Hosting Package",
    description: "Everything you need in one place — from resources to support — providing a complete, hassle-free hosting experience.",
  },
  {
    number: "04",
    title: "Unlimited Bandwidth",
    description: "Handle any amount of traffic with no extra costs, ensuring your website remains fast and accessible even during peak times.",
  },
];

export interface BdixVpsServerData {
  best_choice_title?: string | null;
  best_choice_subtitle?: string | null;
  best_choice_features?: {
    id: number;
    title?: string | null;
    subtitle?: string | null;
  }[] | null;
}

export default function WhyChooseUsSection({
  data,
}: {
  data?: BdixVpsServerData;
}) {
  const featureItems =
    data?.best_choice_features && data.best_choice_features.length > 0
      ? data.best_choice_features.map((feature, index) => ({
          number: String(index + 1).padStart(2, "0"),
          title: feature.title ?? "",
          description: feature.subtitle ?? "",
        }))
      : features;
  return (
    <section className="relative w-full overflow-hidden py-12 md:py-20">
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat block dark:hidden"
        style={{
          backgroundImage: `url(${choosebg.src})`,
        }}
      />

      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat hidden dark:block"
        style={{
          backgroundImage: `url(${choosebgdark.src})`,
        }}
      />
      <div className="relative z-10">
        <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0">
          <div className="flex flex-col items-center gap-8 sm:gap-10 lg:flex-row lg:gap-12 xl:gap-16 w-full">
            <div className="flex flex-col justify-center w-full lg:w-5/12">
              <SectionHeading className="mb-2">
                {data?.best_choice_title || "Why Our BDIX VPS Hosting Is Your Best Choice?"}
              </SectionHeading>
              <SectionSubHeading className="mx-auto md:my-2 my-0 text-justify">
                {data?.best_choice_subtitle ||
                  "Our BDIX VPS hosting delivers unmatched speed, reliability, and control—designed to meet the unique demands of your website or application. With flexible plans and dedicated resources, we ensure your online presence performs at its peak."}
              </SectionSubHeading>
            </div>

            <div className="relative w-full lg:w-7/12 flex flex-col sm:flex-row sm:items-center">
              {/* <div className="absolute top-2 right-2 sm:relative sm:top-auto sm:right-auto sm:shrink-0 sm:-mr-8 md:-mr-10 z-10 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 2xl:w-24 2xl:h-24 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center p-2 sm:p-2.5 md:p-3 lg:p-4">
              <Image
                src={smallLogo}
                alt="HostOrbis Icon"
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div> */}

              <div className="absolute sm:absolute -top-5 right-4 md:right-4 md:-top-8 w-12 h-12 md:w-16 md:h-16 lg:relative lg:top-auto lg:right-auto lg:shrink-0 lg:-mr-8 lg:w-20 lg:h-20 2xl:w-24 2xl:h-24 bg-primary rounded-lg sm:rounded-xl flex items-center justify-center p-2 sm:p-2.5 md:p-3 lg:p-4">
                {" "}
                <Image src={smallLogo} alt="HostOrbis Icon" width={64} height={64} className="w-full h-full object-contain" />{" "}
              </div>

              <div className="w-full bg-background rounded-xl p-5 sm:p-8 md:p-10 lg:p-12 xl:p-14 2xl:p-16">
                <div className="">
                  {featureItems.map((feature) => (
                    <div key={feature.number} className="flex items-start gap-3 sm:gap-5 md:gap-6 lg:gap-7">
                      <div className="flex shrink-0 flex-col items-center">
                        <span className="text-base sm:text-xl md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-bold text-primary tracking-tight kameron dark:text-foreground-secondary">
                          {feature.number}
                        </span>

                        <div className="mt-1 sm:mt-1.5 w-[3px] sm:w-[4px] h-12 sm:h-16 md:h-20 lg:h-24 2xl:h-22 bg-primary/15 rounded-full flex flex-col items-center">
                          <div className="w-full h-1/2 bg-primary rounded-full" />
                        </div>
                      </div>

                      <div className="pt-0.5">
                        <h3 className="tracking-tight urbanist text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug text-primary">{feature.title}</h3>
                        <p className="mt-1 sm:mt-1.5 
                        text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-foreground-secondary
                        ">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
