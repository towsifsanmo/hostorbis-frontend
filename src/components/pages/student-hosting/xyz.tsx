import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import React from "react";
import herobg from "@/assets/home/herolight.png";
import herobgDark from "@/assets/home/herodark.jpg";
import Container from "@/components/layout/Container";
import curve from "@/assets/student-hosting/curvelight.png";
import curvedark from "@/assets/student-hosting/curvedark.png";
import Image from "next/image";

export default function Benefit() {
  const data = [
    {
      id: "01",
      title: "High Availability Hosting",
      description:
        "Our student web hosting services guarantee reliable uptime and uninterrupted access to your website, ensuring you stay online 24/7.",
    },
    {
      id: "02",
      title: "Optimized Performance Storage",
      description:
        "We provide SSD storage for lightning-fast data retrieval, resulting in superior website performance and an excellent user experience.",
    },
    {
      id: "03",
      title: "Next-Generation Website Security",
      description:
        "Your website's security is our priority with next-gen firewalls that protect your site from online threats.",
    },
    {
      id: "04",
      title: "Managed Hosting Services",
      description:
        "HostOrbis takes care of your hosting needs—from initial setup to daily management—so you can focus on your content.",
    },
  ];
  return (
    <section
      className="relative py-10 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32 w-full bg-cover bg-center bg-no-repeat bg-(image:--hero-bg) dark:bg-(image:--hero-bg-dark)"
      style={
        {
          "--hero-bg": `url(${herobg.src})`,
          "--hero-bg-dark": `url(${herobgDark.src})`,
        } as React.CSSProperties
      }
    >
    

      <Container className="">
        <div className="flex flex-col justify-center text-center max-w-3xl mx-auto items-center">
          <SectionHeading className="text-center">
            Key Benefits of HostOrbis Student Hosting
          </SectionHeading>
          <SectionSubHeading className="mt-2">
            Our student hosting plans are designed for performance, security,
            and ease of use, providing you with everything you need for a
            seamless web experience. Here’s what you can expect:
          </SectionSubHeading>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-6 relative z-10 mt-20">
          {data.map((item, index) => (
            <div
              key={item.id}
              className={`flex justify-center ${
                index % 2 === 0 ? "lg:mt-24" : ""
              }`}
            >
              <div className="relative w-[392px] h-[392px] p-4 rounded-full  border border-border bg-background  shadow flex flex-col justify-center items-center text-center">
                <div className="absolute -top-4 right-0 -translate-x-1/2 w-24 h-24 rounded-full bg-primary dark:bg-[#4D5DE2] dark:text-[#CAD2FF] text-white flex items-center justify-center text-5xl font-normal shadow-md">
                  {item.id}
                </div>

                <h3 className="text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug dark:text-foreground mb-2">
                  {item.title}
                </h3>

                <p
                  className=" text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg dark:text-foreground-secondary"
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
