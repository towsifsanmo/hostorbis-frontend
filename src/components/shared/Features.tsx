import React from "react";
import { IoMdTime } from "react-icons/io";
import { MdOutlineSecurity, MdSpeed } from "react-icons/md";

interface FeaturesProps {
  items?: (string | null | undefined)[];
}

export default function Features({ items }: FeaturesProps) {
  return (
    <div className="text-primary dark:text-foreground-secondary flex flex-col lg:space-y-0 space-y-2 items-center lg:gap-6 lg:flex-row">
      <div className=" flex items-center justify-center gap-1 ">
        <IoMdTime />
        <p>{items?.[0] ?? "Professional Support 24/7"}</p>
      </div>
      <div className=" flex items-center justify-center gap-1  ">
        <MdSpeed />
        <p>{items?.[1] ?? "Speed Guaranteed"}</p>
      </div>
      <div className=" flex items-center justify-center gap-1 ">
        <MdOutlineSecurity/>
        <p>{items?.[2] ?? "Zero-Compromise Security"}</p>
      </div>
    </div>
  );
}
