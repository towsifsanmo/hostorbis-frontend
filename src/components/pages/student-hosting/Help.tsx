import React from "react";
import ActionBanner from "@/components/shared/ActionBanner";
import bglight from "@/assets/domain-registration/helplight.png";
import bgdark from "@/assets/domain-registration/helpdark.png";
import { BsFillQuestionCircleFill } from "react-icons/bs";
import { IoIosChatbubbles } from "react-icons/io";

export default function Help() {
  return (
    <ActionBanner
      bgLight={bglight}
      bgDark={bgdark}
      icon={
        <div className="text-primary text-3xl sm:text-4xl md:text-5xl lg:text-6xl flex-shrink-0 p-1">
          <BsFillQuestionCircleFill />
        </div>
      }
      title="Need Some Help?"
      description={
        <div className="space-y-3">
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground">
            Contact Our 24/7 Student Hosting Support Team
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-foreground-secondary max-w-4xl mx-auto">
            Our expert technical advisors are available 24/7 via live chat to assist you with setting up or managing your website. Whether you need help with configuration, troubleshooting, or simply have questions, we&apos;re here to support you.
          </p>
        </div>
      }
      actions={
        <div className="flex justify-center items-stretch text-primary w-full sm:max-w-[280px] md:max-w-[320px]">
          <button
            type="button"
            className="flex bg-primary/10 py-3.5 px-5 sm:px-6 rounded-2xl md:rounded-lg items-center justify-center sm:justify-start gap-3.5 sm:gap-4 cursor-pointer hover:bg-primary/20 transition-colors dark:text-foreground-secondary w-full h-[68px] sm:h-[76px]"
          >
            <IoIosChatbubbles className="text-3xl md:text-4xl flex-shrink-0" />
            <div className="text-left leading-tight">
              <p className="text-xs sm:text-sm font-semibold">Live Support</p>
              <p className="text-sm sm:text-base md:text-lg font-bold">
                Open Support Ticket
              </p>
            </div>
          </button>
        </div>
      }
    />
  );
}

