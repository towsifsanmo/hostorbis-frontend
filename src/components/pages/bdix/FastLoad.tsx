import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import Image from "next/image";
import React from "react";
import icon from "@/assets/bdix/oicon.png";
import icondark from "@/assets/bdix/oicondark.png";
import admin from "@/assets/bdix/admin2.png";
import admindark from "@/assets/bdix/admindark.png";
import cpanel from "@/assets/bdix/cpanel2.png";
import cpaneldark from "@/assets/bdix/cpaneldark.png";
import { FaCheckCircle } from "react-icons/fa";
import fastbg from "@/assets/bdix/fastbg.png";
import fastbgdark from "@/assets/bdix/fastbgdark.png";

export default function FastLoad() {
  const data = ["Latest Hardware", "Original cPanel", "10x High Speed"];
  return (
    <Container className="py-12">
      <div className="max-w-2xl md:hidden ">
        <SectionHeading className="text-center ">
          Experience Blazing Fast Load Times
        </SectionHeading>
        <p className="text-center mt-4 mb-6">
          Experience the power of lightning-fast loading speeds with Hostorbis!
          Our BDIX hosting solutions are specifically designed to optimize
          performance for websites targeting local audiences in Bangladesh. By
          utilizing our state-of-the-art BDIX server, your site loads quickly
          and efficiently, providing a seamless experience for your visitors.
        </p>
      </div>
      <div
        className="relative flex items-center justify-center bg-center bg-cover bg-no-repeat rounded-2xl h-[30vh] md:min-h-[60vh] lg:min-h-[80vh] bg-(image:--hero-bg) dark:bg-(image:--hero-bg-dark)"
        style={
          {
            "--hero-bg": `url(${fastbg.src})`,
            "--hero-bg-dark": `url(${fastbgdark.src})`,
          } as React.CSSProperties
        }
      >
        <div className="max-w-4xl hidden md:block">
          <SectionHeading className="text-center text-[#F1F3FE] dark:text-foreground-secondary ">
            Experience Blazing Fast Load Times
          </SectionHeading>
          <p className="text-center text-[#F1F3FE] dark:text-foreground-secondary mt-4">
            Experience the power of lightning-fast loading speeds with
            Hostorbis! Our BDIX hosting solutions are specifically designed to
            optimize performance for websites targeting local audiences in
            Bangladesh. By utilizing our state-of-the-art BDIX server, your site
            loads quickly and efficiently, providing a seamless experience for
            your visitors.
          </p>
        </div>
        <Image
          src={icon}
          alt="Icon"
          className="absolute left-3 top-3 md:left-8 md:top-10 lg:w-52 md:w-36 w-20 block dark:hidden"
        />
        <Image
          src={icondark}
          alt="Icon"
          className="absolute left-3 top-3 md:left-8 md:top-10 lg:w-52 md:w-36 w-20 hidden dark:block"
        />

        <div className="bg-background-secondary absolute right-3 top-3 md:top-8 md:right-8 px-8 py-4 rounded-lg space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex gap-2 items-center">
              <FaCheckCircle className="text-primary dark:text-[#788DFF] text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl" />
              <p className="text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl 2xl:text-2xl text-primary font-medium dark:text-foreground-secondary">
                {item}
              </p>
            </div>
          ))}
        </div>

        <Image
          src={admin}
          alt="Icon"
          className="absolute md:left-12 left-0 bottom-0 2xl:w-md xl:w-sm lg:w-80 md:w-54 w-30 block dark:hidden"
        />
        <Image
          src={admindark}
          alt="Icon"
          className="absolute md:left-12 left-0 bottom-0 lg:w-96 md:w-54 w-30 hidden dark:block"
        />

        <div className="absolute right-0 bottom-0">
          <div className="relative">
            <Image
              src={cpanel}
              alt="Icon"
              className="lg:w-md 2xl:w-3xl xl:w-2xl md:w-92 w-40 block dark:hidden rounded-br-2xl"
            />
            <Image
              src={cpaneldark}
              alt="Icon"
              className="lg:w-md 2xl:w-3xl xl:w-2xl md:w-92 w-40 hidden dark:block rounded-br-2xl"
            />
          </div>
        </div>
      </div>
    </Container>
  );
}
