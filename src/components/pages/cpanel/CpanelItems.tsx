import React from "react";
import logo1 from "@/assets/home/logo1.png";
import logo2 from "@/assets/home/logo2.png";
import logo3 from "@/assets/home/logo3.png";
import logo4 from "@/assets/home/logo4.png";
import logo5 from "@/assets/home/logo5.png";
import Image from "next/image";
import Container from "@/components/layout/Container";
import type { StaticImageData } from "next/image";

interface Sponsor {
  id: number;
  image: string;
  status: boolean;
}

interface SponsorLogo {
  id: number | string;
  src: string | StaticImageData;
  alt: string;
}

const getImageUrl = (image: string) => {
  if (/^https?:\/\//i.test(image)) return image;
  const imagePath = image.startsWith("/") ? image : `/${image}`;
  return `${(process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "").replace(/\/$/, "")}${imagePath}`;
};

const defaultLogos: SponsorLogo[] = [
  { id: "wordpress", src: logo1, alt: "WordPress" },
  { id: "joomla", src: logo2, alt: "Joomla" },
  { id: "softaculous", src: logo3, alt: "Softaculous" },
  { id: "imunify", src: logo4, alt: "Imunify" },
  { id: "cpanel", src: logo5, alt: "cPanel" },
];

export default function Items({ sponsors = [] }: { sponsors?: Sponsor[] }) {
  const logos: SponsorLogo[] = sponsors.length
    ? sponsors
        .filter((sponsor) => sponsor.status)
        .map((sponsor) => ({
          id: sponsor.id,
          src: getImageUrl(sponsor.image),
          alt: `Sponsor ${sponsor.id}`,
        }))
    : defaultLogos;
  const marqueeLogos = [...logos, ...logos, ...logos];

  return (
    <section className="w-full py-8 sm:py-12 md:py-16 lg:py-20 xl:py-24 overflow-hidden">
      <Container className="px-4 sm:px-6 lg:px-8">
        <div className="relative flex w-full items-center justify-center">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 backdrop-blur-[2px] [mask-image:linear-gradient(to_right,black_20%,transparent_100%)] sm:hidden" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/4 backdrop-blur-[2px] [mask-image:linear-gradient(to_left,black_20%,transparent_100%)] sm:hidden" />

          <div className="hidden sm:block absolute inset-0 pointer-events-none z-10 [mask-image:linear-gradient(to_right,transparent_0,black_128px,black_calc(100%-128px),transparent_100%)]" />

          <div className="flex w-full overflow-hidden">
            <div className="flex w-max animate-marquee items-center space-x-6 sm:space-x-8 md:space-x-12 lg:space-x-16 xl:space-x-20 2xl:space-x-24">
              {marqueeLogos.map((logo, index) => (
                <div
                  key={`${logo.id}-${index}`}
                  className="flex shrink-0 items-center justify-center p-2 w-auto transition-all duration-300"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={200}
                    height={100}
                    className="h-6 w-auto object-contain sm:h-6 md:h-8 lg:h-10 xl:h-12 2xl:h-14"
                    priority
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
