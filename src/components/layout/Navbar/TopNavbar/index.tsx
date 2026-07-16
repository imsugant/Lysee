"use client";

import { cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import Link from "next/link";
import React from "react";
import { NavMenu } from "../navbar.types";
import { MenuList } from "./MenuList";
import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { MenuItem } from "./MenuItem";
import Image from "next/image";
import ResTopNavbar from "./ResTopNavbar";
import CartBtn from "./CartBtn";
import NavbarSearch from "./NavbarSearch";
import { Heart } from "lucide-react";
import { useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { BRAND } from "@/lib/brand";
import { ROUTES } from "@/lib/routes";

const data: NavMenu = [
  {
    id: 1,
    type: "MenuItem",
    label: "Home",
    url: ROUTES.HOME,
    children: [],
  },
  {
    id: 2,
    label: "Shop",
    type: "MenuList",
    children: [
      {
        id: 21,
        label: "All Clothes",
        url: ROUTES.SHOP,
        description: `Explore the complete ${BRAND.name} minimalist catalog.`,
      },
      {
        id: 22,
        label: "Men's Clothes",
        url: `${ROUTES.SHOP}?category=men`,
        description: "Aesthetic luxury essentials for the modern man.",
      },
      {
        id: 23,
        label: "Women's Clothes",
        url: `${ROUTES.SHOP}?category=women`,
        description: "Elegant and timeless silhouettes for women.",
      },
      {
        id: 24,
        label: "Festive Collection",
        url: `${ROUTES.SHOP}?category=festive`,
        description: "Modernized festive wear with a premium touch.",
      },
    ],
  },
  {
    id: 3,
    type: "MenuItem",
    label: "Collections",
    url: ROUTES.COLLECTIONS,
    children: [],
  },
  {
    id: 4,
    type: "MenuItem",
    label: "Customize (Coming Soon)",
    url: "#",
    children: [],
  },
  {
    id: 5,
    type: "MenuItem",
    label: "About",
    url: `${ROUTES.HOME}#brand-story`,
    children: [],
  },
  {
    id: 6,
    type: "MenuItem",
    label: "Track Order",
    url: `${ROUTES.ACCOUNT}?tab=orders`,
    children: [],
  },
  {
    id: 7,
    type: "MenuItem",
    label: "Contact",
    url: ROUTES.CONTACT,
    children: [],
  },
];

const TopNavbar = () => {
  const wishlistItems = useAppSelector(
    (state: RootState) => state.wishlist?.items || []
  );

  return (
    <nav className="sticky top-0 bg-white border-b border-black/5 z-20">
      <div className="flex relative max-w-frame mx-auto items-center justify-between py-4 md:py-5 px-4 xl:px-0">
        <div className="flex items-center">
          <div className="block md:hidden mr-4">
            <ResTopNavbar data={data} />
          </div>
          <Link
            href={ROUTES.HOME}
            className={cn([
              satoshi.className,
              "text-2xl lg:text-[28px] font-bold tracking-widest mr-3 lg:mr-10",
            ])}
          >
            {BRAND.name}
          </Link>
        </div>
        
        <NavigationMenu className="hidden md:flex mr-4">
          <NavigationMenuList>
            {data.map((item) => (
              <React.Fragment key={item.id}>
                {item.type === "MenuItem" && (
                  <MenuItem label={item.label} url={item.url} />
                )}
                {item.type === "MenuList" && (
                  <MenuList data={item.children} label={item.label} />
                )}
              </React.Fragment>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden md:flex flex-1 justify-center mr-6">
          <NavbarSearch />
        </div>

        <div className="flex items-center space-x-1.5 md:space-x-3.5">
          <Link href={ROUTES.SHOP} className="block md:hidden p-1 opacity-75 hover:opacity-100 transition-all">
            <Image
              priority
              src="/icons/search-black.svg"
              height={22}
              width={22}
              alt="search"
              className="max-w-[22px] max-h-[22px]"
            />
          </Link>
          
          <Link
            href="/account?tab=wishlist"
            className="relative p-1 text-black opacity-75 hover:opacity-100 transition-all flex items-center justify-center"
          >
            <Heart className="w-5.5 h-5.5" />
            {wishlistItems.length > 0 && (
              <span className="bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center absolute -top-1.5 -right-1.5 font-bold">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <CartBtn />

          <Link href="/account" className="p-1 opacity-75 hover:opacity-100 transition-all flex items-center justify-center">
            <Image
              priority
              src="/icons/user.svg"
              height={22}
              width={22}
              alt="user"
              className="max-w-[22px] max-h-[22px]"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
