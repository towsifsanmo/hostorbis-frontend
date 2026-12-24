// import React from "react";
// import Image from "next/image";
// import Container from "@/components/layout/Container";
// import benefitlite from "@/assets/student-hosting/benefitlite.png";
// import herobgDark from "@/assets/home/herodark.jpg";
// import curve from "@/assets/student-hosting/curvelight.png";
// import curvedark from "@/assets/student-hosting/curvedark.png";
// import SectionHeading from "@/components/shared/typography/SectionHeading";
// import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

// export default function Benefit() {
//   const data = [
//     {
//       id: "01",
//       title: "High Availability Hosting",
//       description:
//         "Our student web hosting services guarantee reliable uptime and uninterrupted access to your website, ensuring you stay online 24/7.",
//       desktopOffset: "lg:mt-20 xl:mt-24 2xl:mt-28",
//       badgeClass: "top-[4%] right-[4%]",
//     },
//     {
//       id: "02",
//       title: "Optimized\nPerformance Storage",
//       description:
//         "We provide SSD storage for lightning-fast data retrieval, resulting in superior website performance and an excellent user experience.",
//       desktopOffset: "lg:mt-0",
//       badgeClass: "-top-2 right-[20%] xl:-top-3 xl:right-[22%]",
//     },
//     {
//       id: "03",
//       title: "Next-Generation Website\nSecurity",
//       description:
//         "Your website's security is our priority with next-gen firewalls that protect your site from online threats, providing you peace of mind.",
//       desktopOffset: "lg:mt-14 xl:mt-18 2xl:mt-20",
//       badgeClass: "top-[6%] right-[3%]",
//     },
//     {
//       id: "04",
//       title: "Managed Hosting Services",
//       description:
//         "HostOrbis takes care of your hosting needs—from initial setup to daily management. This way, you can focus on your studies.",
//       desktopOffset: "lg:mt-2 xl:mt-3 2xl:mt-4",
//       badgeClass: "-top-2 right-[22%] xl:-top-3 xl:right-[25%]",
//     },
//   ];

//   return (
//     <section
//       className="relative py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32 w-full bg-cover bg-center bg-no-repeat bg-(image:--hero-bg) dark:bg-(image:--hero-bg-dark) overflow-hidden"
//       style={
//         {
//           "--hero-bg": `url(${benefitlite.src})`,
//           "--hero-bg-dark": `url(${herobgDark.src})`,
//         } as React.CSSProperties
//       }
//     >
//       <Container className="my-0">
//         <div className="flex flex-col justify-center text-center max-w-3xl mx-auto items-center">
//           <SectionHeading className="text-center">
//             Key Benefits of HostOrbis Student Hosting
//           </SectionHeading>
//           <SectionSubHeading className="mt-2">
//             Our student hosting plans are designed for performance, security,
//             and ease of use, providing you with everything you need for a
//             seamless web experience. Here’s what you can expect:
//           </SectionSubHeading>
//         </div>

//         <div className="relative  w-full max-w-[1920px] mx-auto mt-16 xl:mt-20 2xl:mt-24 pb-8">
//           <div
//             className="
//       absolute
//       pointer-events-none
//       z-0

//       /* Mobile / Tablet */
//       top-1/2
//       left-1/2
//       -translate-x-1/2
//       -translate-y-1/2
//       w-[900px]
//       max-w-none
//       -rotate-90

//       /* Desktop */
//       lg:inset-x-0
//       lg:top-1/2
//       lg:left-auto
//       lg:w-full
//       lg:-translate-x-0
//       lg:-translate-y-1/2
//       lg:rotate-0
//     "
//           >
//             <Image
//               src={curve}
//               alt="Benefit trajectory wave"
//               width={1920}
//               height={370}
//               priority
//               className="
//         w-full
//         h-auto
//         object-contain
//         block
//         dark:hidden
//         select-none
//       "
//             />

//             <Image
//               src={curvedark}
//               alt="Benefit trajectory wave"
//               width={1920}
//               height={370}
//               priority
//               className="
//         w-full
//         h-auto
//         object-contain
//         hidden
//         dark:block
//         select-none
//       "
//             />
//           </div>
//           <div
//             className="
//     relative z-10
//     grid
//     grid-cols-1
//     lg:grid-cols-4
//     gap-6
//     sm:gap-5
//     md:gap-6
//     xl:gap-6
//     2xl:gap-8
//     px-4
//     sm:px-6
//     md:px-10
//     xl:px-14
//     2xl:px-16
//     items-start
//   "
//           >
//             {data.map((item) => (
//               <div
//                 key={item.id}
//                 className={`flex justify-center ${item.desktopOffset}`}
//               >
//                 <div
//                   className="
//           group relative
//           w-[180px]
//           sm:w-[200px]
//           md:w-[220px]
//           lg:w-[240px]
//           xl:w-[260px]
//           2xl:w-[420px]
//           aspect-square
//           rounded-full
//           border border-border
//           bg-background
//           shadow
//           flex flex-col
//           justify-center
//           items-center
//           text-center
//           p-4
//           sm:p-5
//           md:p-6
//           lg:p-5
//           xl:p-7
//           2xl:p-8
//         "
//                 >
//                   <div
//                     className="
//             absolute
//             -top-1
//             right-1

//             sm:-top-2
//             sm:right-2

//             md:right-3
//             lg:right-3
//             xl:right-10

//             w-9 h-9
//             sm:w-10 sm:h-10
//             md:w-11 md:h-11
//             lg:w-11 lg:h-11
//             xl:w-14 xl:h-14
//             2xl:w-16 2xl:h-16

//             text-sm
//             sm:text-base
//             md:text-base
//             lg:text-base
//             xl:text-xl
//             2xl:text-2xl

//             select-none
//             rounded-full

//             bg-primary
//             dark:bg-[#4D5DE2]
//             dark:text-[#CAD2FF]
//             text-white

//             flex
//             items-center
//             justify-center
//             font-normal
//           "
//                   >
//                     {item.id}
//                   </div>

//                   <h3
//                     className="
//             urbanist
//             font-semibold
//             dark:text-foreground
//             leading-snug
//             whitespace-pre-line

//             text-xs
//             sm:text-sm
//             md:text-base
//             lg:text-[15px]
//             xl:text-base
//             2xl:text-lg

//             mb-1
//             sm:mb-1.5
//             md:mb-1.5
//             lg:mb-1.5
//             xl:mb-2

//             max-w-[125px]
//             sm:max-w-[140px]
//             md:max-w-[155px]
//             lg:max-w-[170px]
//             xl:max-w-[210px]
//             2xl:max-w-[230px]
//           "
//                   >
//                     {item.title}
//                   </h3>

//                   {/* Description */}
//                   <p
//                     className="
//             dark:text-foreground-secondary
//             leading-relaxed

//             text-[9px]
//             sm:text-[10px]
//             md:text-[11px]
//             lg:text-[10px]
//             xl:text-[12px]
//             2xl:text-[16px]

//             max-w-[120px]
//             sm:max-w-[135px]
//             md:max-w-[145px]
//             lg:max-w-[155px]
//             xl:max-w-[200px]
//             2xl:max-w-[300px]
//           "
//                   >
//                     {item.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }

import React from "react";

import Image from "next/image";

import Container from "@/components/layout/Container";

import benefitlite from "@/assets/student-hosting/benefitlite.png";

import herobgDark from "@/assets/home/herodark.jpg";

import curve from "@/assets/student-hosting/curvelight.png";

import curvedark from "@/assets/student-hosting/curvedark.png";

import SectionHeading from "@/components/shared/typography/SectionHeading";

import SectionSubHeading from "@/components/shared/typography/SectionSubHeading";

export interface StudentBenefitItem {
  id: number;
  title?: string | null;
  subtitle?: string | null;
}

export default function Benefit({ items }: { items?: StudentBenefitItem[] }) {
  const fallbackData = [
    {
      id: "01",
      title: "High Availability Hosting",
      description:
        "Our student web hosting services guarantee reliable uptime and uninterrupted access to your website, ensuring you stay online 24/7.",
      desktopOffset: "lg:mt-20 xl:mt-24 2xl:mt-28",
      badgeClass: "top-[4%] right-[4%]",
    },
    {
      id: "02",
      title: "Optimized\nPerformance Storage",
      description:
        "We provide SSD storage for lightning-fast data retrieval, resulting in superior website performance and an excellent user experience.",
      desktopOffset: "lg:mt-0",
      badgeClass: "-top-2 right-[20%] xl:-top-3 xl:right-[22%]",
    },
    {
      id: "03",
      title: "Next-Generation Website\nSecurity",
      description:
        "Your website's security is our priority with next-gen firewalls that protect your site from online threats, providing you peace of mind.",
      desktopOffset: "lg:mt-14 xl:mt-18 2xl:mt-20",
      badgeClass: "top-[6%] right-[3%]",
    },
    {
      id: "04",
      title: "Managed Hosting Services",
      description:
        "HostOrbis takes care of your hosting needs—from initial setup to daily management. This way, you can focus on your studies.",
      desktopOffset: "lg:mt-2 xl:mt-3 2xl:mt-4",
      badgeClass: "-top-2 right-[22%] xl:-top-3 xl:right-[25%]",
    },
  ];

  const data =
    items && items.length > 0
      ? items.map((item, index) => {
          const fallback = fallbackData[index] ?? fallbackData[fallbackData.length - 1];
          return {
            id: String(item.id).padStart(2, "0"),
            title: item.title ?? "",
            description: item.subtitle ?? "",
            desktopOffset: fallback.desktopOffset,
            badgeClass: fallback.badgeClass,
          };
        })
      : fallbackData;

  return (
    <section
      className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat bg-(image:--hero-bg) dark:bg-(image:--hero-bg-dark) py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32"
      style={
        {
          "--hero-bg": `url(${benefitlite.src})`,
          "--hero-bg-dark": `url(${herobgDark.src})`,
        } as React.CSSProperties
      }
    >
      <Container className="my-0">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center text-center">
          <SectionHeading className="text-center">
            Key Benefits of HostOrbis Student Hosting
          </SectionHeading>

          <SectionSubHeading className="mt-2">
            Our student hosting plans are designed for performance, security,
            and ease of use, providing you with everything you need for a
            seamless web experience. Here’s what you can expect:
          </SectionSubHeading>
        </div>

        <div
          className="
            relative
            mx-auto
            mt-16
            w-full
            max-w-7xl

            py-10
            sm:py-12
            md:py-14

            lg:mt-20
            lg:py-0

            xl:mt-20
            2xl:mt-24
          "
        >
          <div
            className="
              absolute
              pointer-events-none
              z-0

              /* Mobile / Tablet */
              top-0
              bottom-0
              left-1/2
              -translate-x-1/2

              w-[900px]
              max-w-none

              -rotate-90

              /* Desktop */
              lg:inset-x-0
              lg:top-1/2
              lg:bottom-auto
              lg:left-auto

              lg:w-full
              lg:-translate-x-0
              lg:-translate-y-1/2

              lg:rotate-0
            "
          >
            <Image
              src={curve}
              alt="Benefit trajectory wave"
              width={1920}
              height={370}
              priority
              className="
                block
                h-full
                w-full
                select-none
                object-contain
                dark:hidden
              "
            />

            <Image
              src={curvedark}
              alt="Benefit trajectory wave"
              width={1920}
              height={370}
              priority
              className="
                hidden
                h-full
                w-full
                select-none
                object-contain
                dark:block
              "
            />
          </div>

          <div
            className="
              relative
              z-10

              grid
              grid-cols-1
              items-center

              gap-10
              sm:gap-12
              md:gap-14

              px-4
              sm:px-6
              md:px-10

              /* Desktop */
              lg:grid-cols-4
              lg:items-start
              lg:gap-6

              xl:gap-6
              xl:px-14

              2xl:gap-8
              2xl:px-16
            "
          >
            {data.map((item) => (
              <div
                key={item.id}
                className={`flex justify-center ${item.desktopOffset}`}
              >
                <div
                  className="
                    group
                    relative

                    flex
                    aspect-square
                    w-[190px]
                    shrink-0
                    flex-col
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-border
                    bg-background
                    p-4
                    text-center
                    shadow

                    sm:w-[210px]
                    sm:p-5

                    md:w-[225px]
                    md:p-6

                    lg:w-[235px]
                    lg:p-5

                    xl:w-[260px]
                    xl:p-6
                  "
                >
                  <div
                    className="
                      absolute
                      -top-1
                      right-4

                      flex
                      aspect-square
                      h-9
                      w-9
                      shrink-0
                      select-none
                      items-center
                      justify-center
                      rounded-full
                      bg-primary
                      text-sm
                      font-normal
                      text-white

                      dark:bg-[#4D5DE2]
                      dark:text-[#CAD2FF]

                      sm:-top-1.5
                      sm:right-4
                      sm:h-10
                      sm:w-10
                      sm:text-base

                      md:right-5
                      md:h-11
                      md:w-11

                      lg:right-4
                      lg:h-11
                      lg:w-11

                      xl:right-5
                      xl:h-12
                      xl:w-12
                      xl:text-lg
                    "
                  >
                    {item.id}
                  </div>

                  <h3
                    className="
                      urbanist
                      mb-1
                      max-w-[130px]
                      whitespace-pre-line
                      text-xs
                      font-semibold
                      leading-snug

                      dark:text-foreground

                      sm:mb-1.5
                      sm:max-w-[145px]
                      sm:text-sm

                      md:mb-1.5
                      md:max-w-[160px]
                      md:text-base

                      lg:mb-1.5
                      lg:max-w-[170px]
                      lg:text-[15px]

                      xl:mb-2
                      xl:max-w-[190px]
                      xl:text-base
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      max-w-[130px]
                      line-clamp-4
                      text-[10px]
                      leading-relaxed

                      dark:text-foreground-secondary

                      sm:max-w-[145px]
                      sm:text-[11px]

                      md:max-w-[160px]
                      md:text-xs

                      lg:max-w-[170px]
                      lg:text-[11px]

                      xl:max-w-[195px]
                      xl:text-xs
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
