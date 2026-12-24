import Container from "@/components/layout/Container";
import Image from "next/image";
import React from "react";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import SafeSvgIcon from "@/components/shared/SafeSvgIcon";

interface AboutSection {
  title: string;
  description: string;
  icon: string | null;
  image: string | null;
}

interface ReliableDomainHosting {
  title: string;
  subtitle: string;
}

interface MissionProps {
  reliableDomainHosting?: ReliableDomainHosting;
  mission?: AboutSection;
  vision?: AboutSection;
}

function getImageUrl(image: string | null) {
  if (!image) return null;
  if (/^https?:\/\//i.test(image)) return image;

  const imagePath = image.startsWith("/")
    ? image
    : `/storage/uploads/${image}`;
  const imageBaseUrl = process.env.NEXT_PUBLIC_API_IMAGE_URL ?? "";

  return `${imageBaseUrl.replace(/\/$/, "")}${imagePath}`;
}

const Mission = ({
  reliableDomainHosting,
  mission,
  vision,
}: MissionProps) => {
  const missionImage = getImageUrl(mission?.image ?? null);
  const visionImage = getImageUrl(vision?.image ?? null);

  return (
    <Container>
      <section className="w-full bg-background ">
        <div className="space-y-8 md:space-y-12 lg:space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-10 xl:gap-16">
            <div className="w-full lg:w-1/2 text-left">
              <SectionHeading className="mb-2">
                {reliableDomainHosting?.title}
              </SectionHeading>
            </div>

            <div className="w-full lg:w-1/2 lg:pt-2 text-left lg:text-right">
              <SectionSubHeading>
                {reliableDomainHosting?.subtitle}
              </SectionSubHeading>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 xl:gap-10">
            <div
              className="
                relative z-0
                min-h-[360px]
                sm:min-h-[400px]
                md:min-h-[440px]
                lg:min-h-[480px]
                xl:min-h-[520px]
                rounded-lg
                overflow-hidden
                flex flex-col justify-between
                p-6 sm:p-8 md:p-10 lg:p-8 xl:p-10 2xl:p-12
                shadow-md
              "
            >
              {missionImage && (
                <Image
                  src={missionImage}
                  alt={mission?.title ?? ""}
                  fill
                  priority
                  className="object-cover -z-10"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              )}

              <div className="absolute inset-0 -z-10 bg-black/10" />

              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-11 lg:h-11 xl:w-12 xl:h-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
                <SafeSvgIcon
                  svg={mission?.icon ?? null}
                  className="h-6 w-6 sm:h-7 sm:w-7 [&>svg]:h-full [&>svg]:w-full"
                />
              </div>

              <div className="space-y-4 md:space-y-5 lg:space-y-4 xl:space-y-6">
                <p className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-base 2xl:text-lg text-white leading-relaxed font-normal max-w-2xl">
                  {mission?.description}
                </p>

                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-bold text-white tracking-tight">
                  {mission?.title}
                </h3>
              </div>
            </div>

            {/* Vision */}
            <div
              className="
                relative z-0
                min-h-[360px]
                sm:min-h-[400px]
                md:min-h-[440px]
                lg:min-h-[480px]
                xl:min-h-[520px]
                rounded-lg
                overflow-hidden
                flex flex-col justify-between
                p-6 sm:p-8 md:p-10 lg:p-8 xl:p-10 2xl:p-12
                shadow-md
              "
            >
              {visionImage && (
                <Image
                  src={visionImage}
                  alt={vision?.title ?? ""}
                  fill
                  priority
                  className="object-cover -z-10"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              )}

              <div className="absolute inset-0 -z-10 bg-black/10" />

              <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-11 lg:h-11 xl:w-12 xl:h-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm">
                <SafeSvgIcon
                  svg={vision?.icon ?? null}
                  className="h-6 w-6 sm:h-7 sm:w-7 [&>svg]:h-full [&>svg]:w-full"
                />
              </div>

              <div className="space-y-4 md:space-y-5 lg:space-y-4 xl:space-y-6">
                <p className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-base 2xl:text-lg text-white leading-relaxed font-normal max-w-2xl">
                  {vision?.description}
                </p>

                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-bold text-white tracking-tight">
                  {vision?.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default Mission;
