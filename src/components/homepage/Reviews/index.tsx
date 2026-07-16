"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { useIsClient } from "usehooks-ts";
import ReviewCard from "@/components/common/ReviewCard";
import { Review } from "@/types/review.types";

type ReviewsProps = { data: Review[] };

const Reviews = ({ data }: ReviewsProps) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const [isDesktop, setIsDesktop] = React.useState(false);
  const isClient = useIsClient();

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const media = window.matchMedia("(min-width: 1024px)");
      const matches = media.matches;
      const timer = setTimeout(() => {
        setIsDesktop(matches);
      }, 0);
      const listener = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
      media.addEventListener("change", listener);
      return () => {
        clearTimeout(timer);
        media.removeEventListener("change", listener);
      };
    }
  }, []);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    const timer = setTimeout(() => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap() + 1);
    }, 0);

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap() + 1);
    };

    api.on("select", onSelect);

    return () => {
      clearTimeout(timer);
      api.off("select", onSelect);
    };
  }, [api]);

  if (!isClient) return null;

  return (
    <section className="overflow-hidden py-16 md:py-24 bg-white border-t border-black/[0.03]">
      <div>
        <Carousel
          setApi={setApi}
          opts={{
            align: "center",
            loop: true,
          }}
          className="relative w-full"
        >
          <div className="relative flex items-end sm:items-center max-w-frame mx-auto mb-10 md:mb-14 px-4 xl:px-0">
            <h2
              className={cn([
                satoshi.className,
                "text-[28px] leading-[32px] md:text-4xl font-bold tracking-widest text-black uppercase mr-auto",
              ])}
            >
              Our Customers
            </h2>
            <div className="flex items-center space-x-1 ml-2">
              <CarouselPrevious variant="ghost" className="text-2xl">
                <FaArrowLeft />
              </CarouselPrevious>
              <CarouselNext variant="ghost" className="text-2xl">
                <FaArrowRight />
              </CarouselNext>
            </div>
          </div>
          <CarouselContent>
            {data.map((review, index) => (
              <CarouselItem
                key={review.id}
                className="w-full max-w-[358px] sm:max-w-[400px] pl-5"
              >
                <ReviewCard
                  className="h-full"
                  data={review}
                  blurChild={
                    data.length >= 6 && (
                      <div
                        className={cn([
                          isDesktop
                            ? (current + 1 === count
                                ? 0
                                : current + 1 > count
                                ? 1
                                : current + 1) === index &&
                               "backdrop-blur-[2px]"
                            : (current === count ? 0 : current) === index &&
                              "backdrop-blur-[2px]",
                          isDesktop
                            ? (current === 1
                                ? count - 2
                                : current === 2
                                ? count - 1
                                : current - 3) === index &&
                              "backdrop-blur-[2px]"
                            : (current === 1
                                ? count - 1
                                : current === 2
                                ? 0
                                : current - 2) === index &&
                              "backdrop-blur-[2px]",
                          "absolute bg-white/10 right-0 top-0 h-full w-full z-10",
                        ])}
                      />
                    )
                  }
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Reviews;
