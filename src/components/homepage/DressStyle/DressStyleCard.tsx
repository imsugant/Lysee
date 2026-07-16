import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import Link from "next/link";
import Image from "next/image";
import React from "react";

type DressStyleCardProps = {
  title: string;
  url: string;
  imageUrl: string;
  className?: string;
};

const DressStyleCard = ({ title, url, imageUrl, className }: DressStyleCardProps) => {
  return (
    <Link
      href={url}
      className={cn([
        satoshi.className,
        "relative w-full h-[220px] md:h-[280px] rounded-none overflow-hidden group block bg-black",
        className,
      ])}
    >
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-w-768px) 100vw, 50vw"
          className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-75"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />
      <div className="absolute bottom-6 left-8 z-10 flex flex-col items-start">
        <span className="text-white text-lg md:text-2xl font-bold uppercase tracking-widest leading-none mb-1">
          {title}
        </span>
        <span className="text-white/60 text-[10px] uppercase tracking-widest font-semibold border-b border-white/20 pb-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Explore Drop
        </span>
      </div>
    </Link>
  );
};

export default DressStyleCard;
