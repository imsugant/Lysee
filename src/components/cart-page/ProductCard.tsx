"use client";

import React from "react";
import { PiTrashFill } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";
import CartCounter from "@/components/ui/CartCounter";
import { Button } from "../ui/button";
import {
  addToCart,
  CartItem,
  remove,
  removeCartItem,
} from "@/lib/features/carts/cartsSlice";
import { useAppDispatch } from "@/lib/hooks/redux";
import { formatPrice } from "@/lib/utils";

type ProductCardProps = {
  data: CartItem;
};

const ProductCard = ({ data }: ProductCardProps) => {
  const dispatch = useAppDispatch();

  const itemPrice = data.discount.percentage > 0
    ? data.price - (data.price * data.discount.percentage) / 100
    : data.discount.amount > 0
    ? data.price - data.discount.amount
    : data.price;

  return (
    <div className="flex items-start space-x-4 py-4">
      <Link
        href={`/shop/product/${data.id}/${data.name.split(" ").join("-")}`}
        className="bg-[#F5F5F5] rounded-[6px] w-[90px] md:w-[110px] aspect-square overflow-hidden flex items-center justify-center flex-shrink-0"
      >
        <Image
          src={data.srcUrl}
          width={110}
          height={110}
          className="w-full h-full object-contain"
          alt={data.name}
          priority
        />
      </Link>
      
      <div className="flex w-full self-stretch flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <Link
              href={`/shop/product/${data.id}/${data.name.split(" ").join("-")}`}
              className="text-black font-semibold text-sm md:text-base hover:underline leading-snug"
            >
              {data.name}
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 hover:bg-black/5 rounded-full flex items-center justify-center text-black/40 hover:text-black"
              onClick={() =>
                dispatch(
                  remove({
                    id: data.id,
                    attributes: data.attributes,
                    quantity: data.quantity,
                  })
                )
              }
            >
              <PiTrashFill className="text-lg" />
            </Button>
          </div>
          
          <div className="flex flex-col space-y-0.5 mt-1">
            <div className="text-xs text-black/60">
              <span className="font-medium text-black">Size: </span>
              {data.attributes[0]}
            </div>
            <div className="text-xs text-black/60">
              <span className="font-medium text-black">Color: </span>
              {data.attributes[1]}
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between flex-wrap gap-2 mt-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-black text-sm md:text-base">
              {formatPrice(itemPrice)}
            </span>
            {data.discount.percentage > 0 && (
              <span className="font-medium text-black/30 line-through text-xs">
                {formatPrice(data.price)}
              </span>
            )}
            {data.discount.amount > 0 && (
              <span className="font-medium text-black/30 line-through text-xs">
                {formatPrice(data.price)}
              </span>
            )}
            {data.discount.percentage > 0 && (
              <span className="text-[9px] py-0.5 px-1.5 bg-black text-white font-semibold rounded">
                -{data.discount.percentage}%
              </span>
            )}
          </div>

          <CartCounter
            initialValue={data.quantity}
            onAdd={() => dispatch(addToCart({ ...data, quantity: 1 }))}
            onRemove={() =>
              data.quantity === 1
                ? dispatch(
                    remove({
                      id: data.id,
                      attributes: data.attributes,
                      quantity: data.quantity,
                    })
                  )
                : dispatch(
                    removeCartItem({ id: data.id, attributes: data.attributes })
                  )
            }
            isZeroDelete
            className="px-3 py-1.5 max-h-8 min-w-[90px] max-w-[100px] border border-black/10 rounded"
          />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
