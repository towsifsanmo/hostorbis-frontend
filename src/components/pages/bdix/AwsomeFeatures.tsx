import Container from "@/components/layout/Container";
import SectionHeading from "@/components/shared/typography/SectionHeading";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function AwsomeFeatures() {
  const data = [
    {
      feature: [
        "Unlimited MySQL Databases",
        "Unlimited FTP Accounts",
        "Unlimited E-Mail Accounts",
        "ionCube PHP Loader",
        "PHP Selector (5.4 - 7.x)",
        "Mariadb 10.x / phpMyAdmin",
      ],
    },
    {
      feature: [
        "Spam Protection",
        "FREE cPanel Migration",
        "Free Sub Domains",
        "Malware & Exploit Scanning",
        "Softaculous Script Installer",
        "FREE Let's Encrypt SSL Certficate",
      ],
    },
    {
      feature: [
        "Latest cPanel",
        "LitesSpeed Web Server",
        "Curl / GD2 / ImageMagick",
        "SSH Access Available",
        "24/7 Technical Support",
        "99.9% Server Uptime Guarantee",
      ],
    },
  ];
  return (
    <Container className=" space-y-6 lg:space-y-10 py-12">
      <div className="flex flex-col items-end w-full ">
        <SectionHeading className="md:text-right text-center max-w-xl">
          Shared Hosting Plans Come With Awesome Features Included
        </SectionHeading>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 items-center justify-center 2xl:gap-10 xl:gap-8 lg:gap-6 md:gap-4 gap-2 w-full">
        {data.map((item, index) => {
          return (
            <div
              key={index}
              className={`pb-8 bg-background-secondary w-full rounded-xl border border-border  ${index === 0 ? "md:mt-0" : ""}
    ${index === 1 ? "md:mt-18" : ""}
    ${index === 2 ? "md:mt-34" : ""}`}
            >
              <div className="flex flex-col border w-full space-y-2 rounded-xl border-border lg:p-6 p-4">
                {item.feature.map((f, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <FaCheckCircle className="text-primary dark:text-[#788DFF] text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl" />
                    <p className="text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl 2xl:text-2xl text-[#7A8895]">{f}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Container>
  );
}
