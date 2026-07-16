"use client";

import { setSizeSelection } from "@/lib/features/products/productsSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { cn } from "@/lib/utils";
import React, { useEffect } from "react";
import { Product } from "@/types/product.types";

type SizeSelectionProps = {
  product: Product;
};

const SizeSelection = ({ product }: SizeSelectionProps) => {
  const { sizeSelection } = useAppSelector(
    (state: RootState) => state.products
  );
  const dispatch = useAppDispatch();

  const sizesList = React.useMemo(() => {
    return product.availableSizes || ["S", "M", "L", "XL"];
  }, [product.availableSizes]);

  // Sync size selection if current selected size is not in the list
  useEffect(() => {
    if (sizesList.length > 0 && !sizesList.includes(sizeSelection)) {
      dispatch(setSizeSelection(sizesList[0]));
    }
  }, [sizesList, sizeSelection, dispatch]);

  return (
    <div className="flex flex-col">
      <div className="flex items-center flex-wrap gap-2">
        {sizesList.map((size, index) => (
          <button
            key={index}
            type="button"
            className={cn([
              "flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-widest border transition-all duration-200 rounded-none",
              sizeSelection === size
                ? "bg-black text-white border-black"
                : "bg-transparent text-black border-black/15 hover:border-black",
            ])}
            onClick={() => dispatch(setSizeSelection(size))}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SizeSelection;
