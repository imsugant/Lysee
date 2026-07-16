import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import headerLogo from "../../../public/images/header-logo.png";

interface LyseeLogoProps {
  className?: string;
}

export const LyseeLogo: React.FC<LyseeLogoProps> = ({ className }) => {
  return (
    <div className={cn("flex items-center", className)}>
      <Image
        src={headerLogo}
        alt="LYSEE"
        width={240}
        height={70}
        priority
        className="h-12 md:h-14 w-auto"
      />
    </div>
  );
};