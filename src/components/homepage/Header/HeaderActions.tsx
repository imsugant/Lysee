"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import { useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { ROUTES } from "@/lib/routes";

export const HeaderActions: React.FC = () => {
  const wishlistItems = useAppSelector(
    (state: RootState) => state.wishlist?.items || []
  );
  const { cart } = useAppSelector((state: RootState) => state.carts);

  return (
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
        href="/wishlist"
        className="relative p-1 text-black opacity-75 hover:opacity-100 transition-all flex items-center justify-center"
      >
        <Heart className="w-5.5 h-5.5" />
        {wishlistItems.length > 0 && (
          <span className="bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center absolute -top-1.5 -right-1.5 font-bold">
            {wishlistItems.length}
          </span>
        )}
      </Link>

      {/* Cart button */}
      <Link href="/cart" className="relative mr-[14px] p-1 opacity-75 hover:opacity-100 transition-all">
        <Image
          priority
          src="/icons/cart.svg"
          height={100}
          width={100}
          alt="cart"
          className="max-w-[22px] max-h-[22px]"
        />
        {cart && cart.totalQuantities > 0 && (
          <span className="border bg-black text-white rounded-full w-fit-h-fit px-1 text-xs absolute -top-3 left-1/2 -translate-x-1/2">
            {cart.totalQuantities}
          </span>
        )}
      </Link>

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
  );
};

export default HeaderActions;
