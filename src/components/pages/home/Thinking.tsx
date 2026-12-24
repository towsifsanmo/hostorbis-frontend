import React from "react";
import Image from "next/image";
import ActionBanner from "@/components/shared/ActionBanner";
import Button from "@/components/shared/Button";
import background from "@/assets/home/background2.webp";
import background2dark from "@/assets/home/background2dark.webp";
import server from "@/assets/home/server.png";

interface ThinkingSwitch {
  switching_hosts_title: string;
  switching_hosts_description: string;
}

interface ThinkingProps {
  thinkingSwitch?: ThinkingSwitch;
}

export default function Thinking({ thinkingSwitch }: ThinkingProps) {
  return (
    <ActionBanner
      bgLight={background}
      bgDark={background2dark}
      icon={
        <div className="bg-primary rounded-full p-2.5 flex items-center justify-center shrink-0 w-10 h-10 sm:w-12 sm:h-12 shadow-sm shadow-primary/25">
          <Image
            src={server}
            alt="server icon"
            width={28}
            height={28}
            className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
          />
        </div>
      }
      title={thinkingSwitch?.switching_hosts_title}
      description={thinkingSwitch?.switching_hosts_description}
      actions={
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          <Button
            size="md"
            variant="primary"
            className="w-full sm:w-auto min-w-[130px] sm:min-w-[145px] justify-center text-center shadow-sm"
          >
            Get Started
          </Button>

          <Button
            variant="outline"
            size="md"
            className="w-full sm:w-auto min-w-[130px] sm:min-w-[145px] justify-center text-center shadow-sm"
          >
            Contact Us
          </Button>
        </div>
      }
    />
  );
}
