import React from "react";
import Link from "next/link";
import DomainHelpSection from "@/components/shared/DomainHelpSection";
import { FaArrowRight } from "react-icons/fa6";
import { IoDocumentText } from "react-icons/io5";

export default function Help() {
  return (
    <DomainHelpSection
      extraAction={
        <Link
          href="/dot-bd-documents"
          className="group flex items-center justify-between gap-4 w-full rounded-2xl md:rounded-lg bg-primary text-white py-3.5 px-5 sm:px-6 shadow-lg shadow-primary/25 ring-2 ring-primary/30 hover:bg-primary/90 hover:shadow-xl transition-all"
        >
          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
            <div className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/15 flex-shrink-0">
              <IoDocumentText className="text-2xl sm:text-3xl" />
            </div>

            <div className="text-left leading-tight">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white/85">
                Required Document Guideline
              </p>
              <p className="text-sm sm:text-base md:text-lg font-bold">
                View .BD Domain Documents &amp; Rules
              </p>
            </div>
          </div>

          <FaArrowRight className="text-base sm:text-lg flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      }
    />
  );
}
