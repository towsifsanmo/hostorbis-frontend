import Image from "next/image";
import React from "react";
import { FaStar, FaStarHalf } from "react-icons/fa";

export default function ReviewBadge() {
  return (
    <div className="border px-6 inline-flex border-border items-center bg-[#F1EFFF] text-[#03063A] py-3 text-xl shadow rounded-lg">
      <div className="flex items-center gap-2">
        Excellent{" "}
        <span className="flex gap-1 text-primary text-lg">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStarHalf />
        </span>{" "}
        200+reviews on
        <Image alt="logo" src={"/logo.png"} width={90} height={40} />
      </div>
    </div>
  );
}
