import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";
import React from "react";
import s1 from "@/assets/domain-registration/s1.png";
import s2 from "@/assets/domain-registration/s2.png";
import s3 from "@/assets/domain-registration/s3.png";
import Image from "next/image";

const data = [
  {
    icon: s1,
    title: "Free Thief Protection",
    subtitle:
      "We understand the importance of protecting your online assets. That's why we offer robust Domain Theft Protection to safeguard your domain name from unauthorized transfers.",
  },
  {
    icon: s2,
    title: "Name Server and DNS Management",
    subtitle:
      "Name servers are the backbone of the internet, ensuring that domain names are translated into IP addresses, allowing users to access websites and online services. A well-managed DNS system is crucial for a website's performance, security, and overall user experience.",
  },
  {
    icon: s3,
    title: "Domain Full Control Panel",
    subtitle:
      "Domain Full Control Panel provides comprehensive tools for managing all aspects of a domain, including DNS settings, email forwarding, subdomains, WHOIS data, and security features, enabling complete control over domain configurations.",
  },
];

/**
 * Geometry (px unless noted)
 *  B        – card border width (border-2)
 *  ARROW    – triangle length, tip to base (unchanged: 26)
 *  LINE     – connector line thickness (unchanged: 3)
 *  SINK     – how far a triangle base sits INSIDE the card border, so it
 *             can never show a sub-pixel gap (same colour, so invisible)
 *  JOIN     – how far the line runs into the triangle, so the line ends
 *             inside the arrowhead instead of butting against its tip
 *  EXIT_Y   – vertical position of the exit arrow on the card (%)
 *  RUN      – horizontal run of the elbow (% of card width)
 *  LINE_FAR – offset of the elbow's outer edge past the RUN distance
 *
 * Absolute children are measured from the card's padding box, which is
 * B px inside the card's outer border edge. All values below account for it.
 */
const B = 2;
const ARROW = 26;
const LINE = 3;
const SINK = 1;
const JOIN = 3;
const EXIT_Y = 44;
const RUN = 25;
const LINE_FAR = 4;

// signed px helper for use inside calc()
const add = (n: number) => (n < 0 ? `- ${-n}px` : `+ ${n}px`);

function Connector({ direction }: { direction: "right" | "left" }) {
  const isRight = direction === "right";
  // the side of the card the connector leaves from
  const near = isRight ? "left" : "right";

  const exitTip = B - SINK + ARROW; // tip of exit arrow, from the padding edge
  const lineStart = exitTip - JOIN; // line starts slightly inside the arrowhead
  const endTop = B + SINK - ARROW; // top of end arrow, relative to next card
  const lineHeightOffset = endTop + JOIN + LINE / 2;

  return (
    <>
      {/* Elbow line: top border = horizontal run, side border = vertical drop */}
      <div
        aria-hidden
        className={`hidden lg:block absolute z-30 pointer-events-none border-primary border-t-[3px] ${
          isRight
            ? "border-r-[3px] rounded-tr-[20px]"
            : "border-l-[3px] rounded-tl-[20px]"
        }`}
        style={{
          top: `calc(${EXIT_Y}% - ${LINE / 2}px)`,
          [near]: `calc(100% + ${lineStart}px)`,
          width: `calc(${RUN}% ${add(LINE_FAR - lineStart)})`,
          height: `calc(${100 - EXIT_Y}% + var(--gap) ${add(lineHeightOffset)})`,
        }}
      />

      {/* Exit triangle – base sits on the card's outer border edge */}
      <div
        aria-hidden
        className={`hidden lg:block absolute z-30 pointer-events-none w-0 h-0 border-y-[18px] border-y-transparent ${
          isRight
            ? "border-l-[26px] border-l-primary"
            : "border-r-[26px] border-r-primary"
        }`}
        style={{
          top: `${EXIT_Y}%`,
          transform: "translateY(-50%)",
          [near]: `calc(100% + ${B - SINK}px)`,
        }}
      />

      {/* End triangle – base sits on the next card's top border, centred on the line */}
      <div
        aria-hidden
        className="hidden lg:block absolute z-30 pointer-events-none w-0 h-0 border-x-[18px] border-x-transparent border-b-[26px] border-b-primary"
        style={{
          top: `calc(100% + var(--gap) ${add(endTop)})`,
          [near]: `calc(${100 + RUN}% ${add(LINE_FAR - LINE / 2)})`,
          transform: `translateX(${isRight ? "-50%" : "50%"})`,
        }}
      />
    </>
  );
}

export interface SmartChoiceItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
}

export default function SmartChoice({
  items,
}: {
  items?: SmartChoiceItem[];
}) {
  const cards =
    items && items.length > 0
      ? items.map((item, index) => ({
          ...item,
          icon: data[index % data.length].icon,
          title: item.title ?? "",
          subtitle: item.subtitle ?? "",
        }))
      : data.map((item, index) => ({ ...item, id: index }));
  return (
    <div className="py-12 w-full">
      <Container className="space-y-6 lg:space-y-10">
        <div className="lg:mb-30">
          <SectionHeading>
            Hostorbis: The Smart <br />
            Choice for Domains
          </SectionHeading>

          <div className="flex justify-end ">
            <SectionSubHeading className="lg:max-w-2xl max-w-xs text-end mt-2">
              Focus on your business and avoid all the web hosting hassles. Our
              managed with 24/7 support that acts as your extended team,
            </SectionSubHeading>
          </div>
        </div>

        <div className="relative w-full">
          {/* --gap MUST match the space-y values on this element */}
          <div className="flex flex-col items-center lg:items-start space-y-8 2xl:space-y-24 lg:space-y-12 [--gap:2rem] lg:[--gap:3rem] 2xl:[--gap:6rem] relative z-20">
            {cards.map((d, indx) => (
              <div
                key={d.id}
                className={`lg:max-w-4/6 2xl:h-[357px] xl:h-[330px] lg:h-[250px] w-full rounded-lg flex border-2 border-primary ${
                  indx === 1 ? "lg:self-end" : ""
                } relative`}
              >
                {/* card 1 → card 2 (exits right edge), card 2 → card 3 (exits left edge) */}
                {indx === 0 && <Connector direction="right" />}
                {indx === 1 && <Connector direction="left" />}

                <div className="w-1/4 flex items-center justify-center">
                  <Image
                    className="w-12 md:w-16"
                    quality={100}
                    alt="choice"
                    src={d.icon}
                  />
                </div>

                <div className="w-3/4 bg-primary dark:bg-[#788DFF] p-4 md:p-6 text-white  flex flex-col justify-center">
                  <h3 className="mb-2 md:mb-4        urbanist
          text-xl
          leading-[1.15]
          font-bold
          tracking-tight
          sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl">
                    {d.title}
                  </h3>

                  <p className="    text-xs
          leading-[1.5]
          font-normal
          lg:text-sm
          xl:text-base
          2xl:text-lg
          ">
                    {d.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}