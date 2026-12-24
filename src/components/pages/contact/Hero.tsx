import React from "react";
import FastBadge from "@/components/shared/FastBadge";
import { IoCall } from "react-icons/io5";
import Button from "@/components/shared/Button";
import { FaAddressCard, FaAt, FaWhatsapp } from "react-icons/fa";
import BackgroundContainer from "@/components/shared/hero-background/BackgroundContainer";
import FeatureList from "@/components/shared/FeatureList";
import Image from "next/image";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import contacthero from "@/assets/contact/contacthero.png";
import contactherodark from "@/assets/contact/contactherodark.png";
import Container from "@/components/layout/Container";

interface ContactBanner {
  title: string;
  description: string;
  image_one: string | null;
  image_two: string | null;
  service_item_one: string | null;
  service_item_two: string | null;
  service_item_three: string | null;
  service_item_four: string | null;
}

interface ContactDetails {
  whatsapp: string;
  company_phone: string;
  company_email: string;
  company_address: string;
}

interface HeroProps {
  banner?: ContactBanner;
  contacts?: ContactDetails;
}

const Hero = ({ banner, contacts }: HeroProps) => {
  
  const whatsappNumber = contacts?.whatsapp?.replace(/\D/g, "");

  const featuresData = [
    {
      icon: <IoCall />,
      title: "Hotline",
      description: contacts?.company_phone
    },
    {
      icon: <FaAt />,
      title: "Email Us",
      description: contacts?.company_email,
    },
    {
      icon: <FaAddressCard />,
      title: "Address",
      description:
        contacts?.company_address,
    },
  ];

  return (
    <BackgroundContainer className="pt-8 sm:pt-10 lg:pt-12 pb-8 lg:pb-0">
      <Container className="my-0 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
          <div className="relative space-y-4 sm:space-y-5 w-full lg:max-w-[50%] max-w-xl lg:text-left text-center flex flex-col items-center lg:items-start">
            <FastBadge />

            <SectionHeading className="mb-0">
              {banner?.title}
            </SectionHeading>

            <SectionSubHeading className="max-w-lg">
              {banner?.description}
            </SectionSubHeading>

            <FeatureList
              items={[
                banner?.service_item_one || undefined,
                banner?.service_item_two || undefined,
                banner?.service_item_three || undefined,
              ]}
              containerClassName="flex lg:justify-start justify-center"
            />

            <div className="pt-1">
              <Button
                size="md"
                variant="primary"
                href={whatsappNumber ? `https://wa.me/${whatsappNumber}` : undefined}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="mr-2 size-4 sm:size-5 shrink-0" />
                Open Whatsapp
              </Button>
            </div>
          </div>

          <div className="w-full lg:flex-1 relative">
            <Image
              src={contacthero}
              alt="contact"
              quality={75}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full max-w-md lg:max-w-lg mx-auto h-auto block dark:hidden"
            />

            <Image
              src={contactherodark}
              alt="contact"
              quality={75}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full max-w-md lg:max-w-lg mx-auto h-auto hidden dark:block"
            />
          </div>
        </div>

        <div className="pt-10 sm:pt-12 lg:pt-14 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {featuresData.map((feature, index) => (
              <div
                key={index}
                className="
                  border border-border
                  rounded-xl
                  lg:rounded-t-xl lg:rounded-b-none
                  p-4 sm:p-5 lg:p-6
                  bg-background
                  flex flex-col items-center text-center
                  min-w-0
                  sm:last:col-span-2 lg:last:col-span-1
                  lg:border-b-0
                "
              >
                <div
                  className="
                    p-3
                    bg-background-secondary
                    rounded-full
                    text-primary dark:text-foreground-secondary
                    text-xl sm:text-2xl
                    mb-3
                  "
                >
                  {feature.icon}
                </div>

                <h3 className="mb-1.5 text-sm sm:text-base lg:text-lg font-semibold leading-snug dark:text-foreground">
                  {feature.title}
                </h3>

                <p className="text-center text-xs sm:text-sm leading-relaxed font-normal dark:text-foreground-secondary break-words">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </BackgroundContainer>
  );
};

export default Hero;
