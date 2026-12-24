import React from "react";
import Image from "next/image";

export default function ChooiseCard({ choice,className="" }: any) {
  const formattedNumber = String(choice.id).padStart(2, "0");
  return (
    <div className={`relative w-full bg-[#F1F3FE] dark:bg-[#020318] rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 shadow-none ${className}`}>
      <div
        className="
          absolute
          top-0
          left-4
          sm:left-5
          w-9
          sm:w-10
          lg:w-11
          h-10
          sm:h-11
          lg:h-12
          bg-primary
          text-white
          font-bold
          text-sm
          sm:text-base
          lg:text-lg
          flex
          items-center
          justify-center
          rounded-b-xl
          shadow-sm
        "
      >
        {formattedNumber}
      </div>

      <div className="flex justify-end mb-2.5 sm:mb-3 lg:mb-4">
        <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full dark:shadow-none shadow-indigo-200/60 shadow-[0_12px_30px_rgba(79,70,229,0.15)] bg-white dark:bg-[#03063A] p-2">
          {typeof choice.icon === "string" ? (
            <img
              src={choice.icon}
              alt={choice.title}
              className="w-full h-full object-contain"
            />
          ) : (
            <Image
              src={choice.icon}
              alt={choice.title}
              className="w-full h-full object-contain"
            />
          )}
        </div>
      </div>

      <div className="space-y-1 sm:space-y-1.5">
        <h3 className="text-sm sm:text-base lg:text-lg font-semibold leading-snug dark:text-foreground">
          {choice.title}
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed font-normal dark:text-foreground-secondary">
          {choice.subtitle || choice.description}
        </p>
      </div>
    </div>
  );
}
