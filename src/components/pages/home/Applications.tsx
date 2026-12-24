import Image from "next/image";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import CountUp from "@/components/shared/CountUp";

interface ThinkingSwitch {
  integrated_title: string;
  integrated_image: string[];
}

interface ApplicationsProps {
  thinkingSwitch?: ThinkingSwitch;
}

export default function Applications({ thinkingSwitch }: ApplicationsProps) {
  const appImages = thinkingSwitch?.integrated_image ?? [];
  const appGroups = [
    appImages.slice(0, 2),
    appImages.slice(2, 4),
    appImages.slice(4),
  ].filter((group) => group.length > 0);
  const integratedTitle = thinkingSwitch?.integrated_title ?? "";
  const numberMatch = integratedTitle.match(/(\d+)(\+?)/);
  const numberIndex = numberMatch?.index ?? 0;
  const titleBeforeNumber = numberMatch
    ? integratedTitle.slice(0, numberIndex)
    : integratedTitle;
  const titleAfterNumber = numberMatch
    ? integratedTitle.slice(numberIndex + numberMatch[0].length)
    : "";
  const titleBeforeThan = titleBeforeNumber.match(/^(.*)\s+than\s*$/);

  return (
    <section className="">
      <Container>
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-0">
          <div className="flex-1 flex justify-center md:justify-end pr-0 md:pr-8 lg:pr-12 xl:pr-16">
            <div className="w-full max-w-[280px] xs:max-w-[340px] sm:max-w-[440px] md:max-w-[380px] lg:max-w-[480px] xl:max-w-[580px] 2xl:max-w-[640px]">
              {/* <h2 className="text-center md:text-left font-bold leading-[1.15] text-2xl xs:text-3xl sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
                Integrated with more
                <span className="block">than 100+</span>
                applications you love
              </h2> */}
              <SectionHeading className="text-center">
                {numberMatch && titleBeforeThan ? (
                  <>
                    {titleBeforeThan[1]}
                    <span className="block">
                      than{" "}
                      <CountUp
                        end={Number(numberMatch[1])}
                        suffix={numberMatch[2]}
                        duration={8}
                      />
                    </span>
                    {titleAfterNumber}
                  </>
                ) : (
                  <>
                    {titleBeforeNumber}
                    {numberMatch && (
                      <CountUp
                        end={Number(numberMatch[1])}
                        suffix={numberMatch[2]}
                        duration={8}
                      />
                    )}
                    {titleAfterNumber}
                  </>
                )}
              </SectionHeading>
            </div>
          </div>

          <div className="hidden md:block w-px self-stretch bg-border"></div>

          <div className="flex-1 flex justify-center md:justify-start pl-0 md:pl-8 lg:pl-12 xl:pl-16">
            <div>
              {appGroups.map((group, index) => (
                <div key={index} className="flex">
                  {group.map((image, i) => (
                    <div
                      key={`${image}-${i}`}
                      className="relative w-16 h-16 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 2xl:w-28 2xl:h-28"
                    >
                      <Image
                        src={`${process.env.NEXT_PUBLIC_API_IMAGE_URL}${image}`}
                        alt={`Application logo ${i + 1}`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
