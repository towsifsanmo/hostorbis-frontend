import cf from "@/assets/bdix-reseller/feture.png";
import cfdark from "@/assets/bdix-reseller/featuredark.png";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

const data = [
  {
    feature: ["99.9% Server Uptime Guarantee", "24/7 Technical Support", "CloudLinux / CageFS", "LitesSpeed Web Server", "Latest cPanel"],
  },
  {
    feature: ["Unlimited Sub Domains", "Unlimited Parked Domains", "Unlimited MySQL Databases", "Unlimited FTP Accounts", "Unlimited E-Mail Accounts"],
  },
  {
    feature: ["Unlimited Sub Domains", "Unlimited Parked Domains", "Unlimited MySQL Databases", "Unlimited FTP Accounts", "Unlimited E-Mail Accounts"],
  },
  {
    feature: ["99.9% Server Uptime Guarantee", "24/7 Technical Support", "CloudLinux / CageFS", "LitesSpeed Web Server", "Latest cPanel"],
  },
  {
    feature: ["Unlimited Sub Domains", "Unlimited Parked Domains", "Unlimited MySQL Databases", "Unlimited FTP Accounts", "Unlimited E-Mail Accounts"],
  },
];

export interface HostingFeatureGroup {
  id: number;
  feature_items?: string[] | null;
}

export default function Features({
  hostingFeatures,
}: {
  hostingFeatures?: HostingFeatureGroup[];
}) {
  const featureGroups =
    hostingFeatures && hostingFeatures.length > 0
      ? hostingFeatures.map((item) => ({ id: item.id, feature: item.feature_items ?? [] }))
      : data.map((item, index) => ({ ...item, id: index }));
  return (
    <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:py-20">
      <SectionHeading className=" text-center mb-9 lg:mb-13 xl:mb-16 2xl:mb-26 leading-[1.1]">BDIX Reseller Hosting Features</SectionHeading>

      <div className="flex flex-col lg:flex-row lg:items-stretch justify-between gap-8 md:gap-16 lg:gap-8">
        <div className="w-full lg:w-[45%] lg:self-stretch">
          <Image width={550} alt="features" src={cf} className="w-full h-auto lg:h-full object-contain mx-auto block dark:hidden" />
          <Image width={550} alt="features" src={cfdark} className="w-full h-auto lg:h-full object-contain mx-auto hidden dark:block" />
        </div>

        <div
          className="
      w-full lg:w-[55%]
      lg:h-[35vh] xl:h-[50vh] 2xl:h-[65vh]
      overflow-y-auto scrollbar-hide
      space-y-4 md:space-y-6 2xl:space-y-6
    "
        >
          {featureGroups.map((item, index) => {
            return (
              <div
                key={item.id}
                className={`
          pb-5 md:pb-16 lg:pb-7 xl:pb-8 2xl:pb-14
          bg-background-secondary
          rounded-3xl md:rounded-4xl lg:rounded-2xl xl:rounded-3xl 2xl:rounded-4xl
          border border-border
          lg:w-[80%]
         ${index % 2 === 0 ? "lg:mr-auto" : "lg:ml-auto"}
        `}
              >
                <div
                  className="
            flex flex-col
            border
            space-y-1 md:space-y-1.5 lg:space-y-0 xl:space-y-1 2xl:space-y-2
            rounded-3xl md:rounded-4xl lg:rounded-2xl xl:rounded-4xl
            border-border
            p-4 md:p-16 lg:p-7 xl:p-8 2xl:p-12
            md:pt-12 lg:pt-5 xl:pt-7 2xl:pt-10
            pb-6 md:pb-10 lg:pb-7 2xl:pb-12
          "
                >
                  {item.feature.map((f, i) => (
                    <div key={i} className="flex gap-2 items-center text-sm md:text-[28px] lg:text-base xl:text-[19px] 2xl:text-[28px]">
                      <FaCheckCircle className="text-primary" />
                      <p className="text-foreground-secondary">{f}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Container>
  );
}
