import { cn } from "@/lib/utils";
import React from "react";

const DocsIcon = ({ className }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      // width="12"
      // height="11"
      viewBox="0 0 12 11"
      fill="none"
      className={cn(className ?? "w-[12px] h-[11px] stroke-white")}
    >
      <path
        d="M10.375 4.625V6.8125C10.375 9 9.5 9.875 7.3125 9.875H4.6875C2.5 9.875 1.625 9 1.625 6.8125V4.1875C1.625 2 2.5 1.125 4.6875 1.125H6.875"
        // stroke="white"
        strokeWidth="0.65625"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.375 4.625H8.625C7.3125 4.625 6.875 4.1875 6.875 2.875V1.125L10.375 4.625Z"
        // stroke="white"
        strokeWidth="0.65625"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.8125 5.9375H6.4375"
        // stroke="white"
        strokeWidth="0.65625"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.8125 7.6875H5.5625"
        // stroke="white"
        strokeWidth="0.65625"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default DocsIcon;
