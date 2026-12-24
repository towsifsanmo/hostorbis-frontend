// import Container from "@/components/layout/Container";
// import SectionHeading from "@/components/shared/typography/SectionHeading";
// import React from "react";
// import women from "@/assets/bdix/women.png";
// import monitor from "@/assets/bdix/monitor.png";
// import orbis from "@/assets/home/orbis.png";
// import Image from "next/image";

// export default function Famus() {
//   const data = [
//     {
//       title: "Softaculous is Easy with cPanel",
//     },
//     {
//       title: "User-Friendly Interface",
//       description:
//         "cPanel is renowned for its intuitive and user-friendly interface. It simplifies the management of your website. From managing domains to organizing files, cPanel makes it straightforward, ensuring less time on technical tasks and more time focusing on your content.",
//     },
//     {
//       title: "Robust Security",
//     },
//   ];
//   return (
//     <Container className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-12 py-12 lg:pb-40 ">
//       <div className=" w-full md:w-1/2 relative">
//         <Image className="lg:w-[85%] md:w-[95%] w-[80%]" src={women} alt="women" />

//         <Image
//           className="absolute lg:-bottom-30 -bottom-20 right-0 w-50 lg:w-92 "
//           src={monitor}
//           alt="women"
//         />
//         <Image
//           className="absolute -bottom-10 left-0 w-30 md:w-40 "
//           src={orbis}
//           alt="orbis"
//         />
//       </div>
//       <div className="w-full mt-20 mt:pb-0  md:w-1/2">
//         <SectionHeading className="text-center md:text-left mt-4 md:mt-8">
//           Elevate Your Hosting with World Famous cPanel
//         </SectionHeading>
//         <div className="flex  flex-col md:space-y-6 space-y-4 mt-6">
//           {data.map((item, index) => {
//             return (
//               <div
//                 key={index}
//                 className="flex relative flex-col gap-2 p-4 border-l-[14px] border-y-8 rounded-2xl border-r-[34px] border border-primary"
//               >
//                 <h3 className="text-lg  font-semibold">{item.title}</h3>
//                 {item.description && (
//                   <p className="text-base  ">{item.description}</p>
//                 )}

//                 <div className="absolute h-full top-0 -right-1 flex items-center justify-center">
//                   <div className=" h-[70%]  shadow-2xl  bg-primary  w-3 rounded-full"></div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </Container>
//   );
// }
"use client";

import React, { useState } from "react";
import Image from "next/image";

import Container from "@/components/layout/Container";
import famous from "@/assets/bdix/famous.png";
import SectionHeading from "@/components/shared/typography/SectionHeading";

export interface ElevateHostingItem {
  id: number;
  title?: string | null;
  description?: string | null;
}

export default function Banner({ items }: { items?: ElevateHostingItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const fallbackData = [
    {
      title: "Softaculous is Easy with cPanel",
      description:
        "cPanel is renowned for its intuitive and user-friendly interface. It simplifies the management of your website. From managing domains to organizing files, cPanel makes it straightforward, ensuring less time on technical tasks and more time focusing on your content.",
    },
    {
      title: "User-Friendly Interface",
      description:
        "cPanel is renowned for its intuitive and user-friendly interface. It simplifies the management of your website. From managing domains to organizing files, cPanel makes it straightforward, ensuring less time on technical tasks and more time focusing on your content.",
    },
    {
      title: "Robust Security",
      description:
        "cPanel is renowned for its intuitive and user-friendly interface. It simplifies the management of your website. From managing domains to organizing files, cPanel makes it straightforward, ensuring less time on technical tasks and more time focusing on your content.",
    },
  ];

  const data =
    items && items.length > 0
      ? items.map((item) => ({
          title: item.title ?? "",
          description: item.description ?? "",
        }))
      : fallbackData;

  return (
    <section className="w-full bg-cover bg-center bg-no-repeat pb-16 lg:pb-0 lg:pt-8 xl:pt-12 2xl:pt-26 py-10 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32">
      <Container className="my-0 md:my-0 lg:my-0 xl:my-0 2xl:my-0 w-full min-h-auto">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8 sm:gap-10 md:gap-12 lg:gap-0 w-full">

          {/* Left Image */}
          <div className="flex-1 w-full flex items-center justify-center lg:justify-start">
            <div className="relative w-full flex items-center justify-center">
              <Image
                src={famous}
                alt="famous image"
                width={926}
                height={900}
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                className="w-full max-h-[800px] object-contain"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1 flex flex-col items-start text-left space-y-5 sm:space-y-6 2xl:space-y-16 xl:space-y-10 lg:space-y-8 w-full max-w-2xl lg:max-w-none">

            <SectionHeading className="text-left mt-4 md:mt-8">
              Elevate Your Hosting with World Famous cPanel
            </SectionHeading>

            <div className="flex flex-col items-start md:space-y-6 space-y-4 mt-6 w-full">
              {data.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <div
                    key={index}
                    onClick={() => {
                      if (item.description) {
                        setActiveIndex(isActive ? null : index);
                      }
                    }}
                    className="group flex relative flex-col items-start gap-2 w-full p-4 border-l-[14px] border-y-8 rounded-2xl border-r-[34px] border border-primary cursor-pointer text-left"
                  >
                    {/* Title */}
                    <h3 className="w-full text-left text-base sm:text-lg md:text-xl lg:text-lg xl:text-xl 2xl:text-2xl font-semibold leading-snug">
                      {item.title}
                    </h3>

                    {/* Description */}
                    {item.description && (
                      <div
                        className={`
                          w-full grid transition-all duration-500 ease-in-out

                          md:grid-rows-[0fr]
                          md:opacity-0
                          md:group-hover:grid-rows-[1fr]
                          md:group-hover:opacity-100

                          ${
                            isActive
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }
                        `}
                      >
                        <div className="min-h-0 w-full overflow-hidden">
                          <p
                            className="
                              block
                              w-full
                              m-0
                              p-0
                              text-left
                              text-xs
                              leading-[1.5]
                              font-normal
                              lg:text-sm
                              xl:text-base
                              2xl:text-lg
                            "
                          >
                            {item.description}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Right Line */}
                    <div className="absolute h-full top-0 -right-1 flex items-center justify-center">
                      <div className="h-[70%] shadow-2xl bg-primary w-3 rounded-full" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}