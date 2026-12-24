import React from "react";
import ActionBanner from "@/components/shared/ActionBanner";
import bglight from "@/assets/domain-registration/helplight.png";
import bgdark from "@/assets/domain-registration/helpdark.png";
import { BsFillQuestionCircleFill } from "react-icons/bs";
import { IoIosChatbubbles, IoMdCall } from "react-icons/io";

export default function DomainHelpSection({
  extraAction,
}: {
  extraAction?: React.ReactNode;
}) {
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
      description="Our best support is here for you 24/7. Call us or give us a text."
      actions={
        <div className="flex flex-col items-center gap-4 w-full sm:max-w-[480px] md:max-w-[520px] lg:max-w-[560px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full justify-center items-stretch text-primary">
            <a
              href="tel:+8809638210977"
              className="flex bg-primary/10 py-3.5 px-5 sm:px-6 rounded-2xl md:rounded-lg items-center justify-center sm:justify-start gap-3.5 sm:gap-4 cursor-pointer hover:bg-primary/20 transition-colors dark:text-foreground-secondary w-full h-[68px] sm:h-[76px]"
            >
              <IoMdCall className="text-3xl md:text-4xl flex-shrink-0" />

              <div className="text-left leading-tight">
                <p className="text-xs sm:text-sm font-semibold">Phone</p>
                <p className="text-sm sm:text-base md:text-lg font-bold">
                  +88 09638210977
                </p>
              </div>
            </a>

            <button
              type="button"
              className="flex bg-primary/10 py-3.5 px-5 sm:px-6 rounded-2xl md:rounded-lg items-center justify-center sm:justify-start gap-3.5 sm:gap-4 cursor-pointer hover:bg-primary/20 transition-colors dark:text-foreground-secondary w-full h-[68px] sm:h-[76px]"
            >
              <IoIosChatbubbles className="text-3xl md:text-4xl flex-shrink-0" />
              <div className="text-left leading-tight">
                <p className="text-xs sm:text-sm font-semibold">Live Support</p>
                <p className="text-sm sm:text-base md:text-lg font-bold">
                  Chat Now
                </p>
              </div>
            </button>
          </div>

          {extraAction}
        </div>
      }
    />
  );
}
