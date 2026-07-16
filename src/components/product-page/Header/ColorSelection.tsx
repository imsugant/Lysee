"use client";

import {
  Color,
  setColorSelection,
} from "@/lib/features/products/productsSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { cn } from "@/lib/utils";
import React, { useEffect } from "react";
import { IoMdCheckmark } from "react-icons/io";
import { Product } from "@/types/product.types";

type ColorSelectionProps = {
  product: Product;
};

const ColorSelection = ({ product }: ColorSelectionProps) => {
  const { colorSelection } = useAppSelector(
    (state: RootState) => state.products
  );
  const dispatch = useAppDispatch();

  // Convert hex color codes to Color items
  const colorsData: Color[] = React.useMemo(() => {
    if (!product.availableColors || product.availableColors.length === 0) {
      return [
        { name: "Brown", code: "#4F4631" },
        { name: "Green", code: "#314F4A" },
        { name: "Blue", code: "#31344F" },
      ];
    }
    return product.availableColors.map((hex) => {
      let name = "Color";
      if (hex === "#000000") name = "Black";
      else if (hex === "#FFFFFF") name = "White";
      else if (hex === "#E0E0E0" || hex === "#CCCCCC") name = "Grey";
      else if (hex === "#E5D9C4") name = "Beige";
      else if (hex === "#0F1E36" || hex === "#1C2430") name = "Navy";
      else if (hex === "#D4E2D4") name = "Sage";
      else if (hex === "#FAF3F0") name = "Off-White";
      else if (hex === "#E8D8C8") name = "Oatmeal";
      else if (hex === "#332C22") name = "Espresso";
      else if (hex === "#3E4A56") name = "Denim";
      else if (hex === "#222A30") name = "Indigo";
      else if (hex === "#4E5D4C") name = "Olive";
      else if (hex === "#2F3E46") name = "Slate";
      else if (hex === "#E0F2FE") name = "Sky";
      return { name, code: hex };
    });
  }, [product.availableColors]);

  // Sync initial color selection on mount
  useEffect(() => {
    if (colorsData.length > 0) {
      // Find if current selection is in the colors list, if not set first
      const exists = colorsData.some((c) => c.code === colorSelection.code);
      if (!exists) {
        dispatch(setColorSelection(colorsData[0]));
      }
    }
  }, [colorsData, colorSelection.code, dispatch]);

  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-widest text-black/40 font-bold mb-3 block">
        Select Color: <span className="text-black font-semibold uppercase">{colorSelection.name}</span>
      </span>
      <div className="flex items-center flex-wrap gap-3">
        {colorsData.map((color, index) => (
          <button
            key={index}
            type="button"
            style={{ backgroundColor: color.code }}
            className={cn([
              "w-7 h-7 flex items-center justify-center border transition-all rounded-full",
              colorSelection.code === color.code 
                ? "ring-1 ring-black ring-offset-2 scale-105" 
                : "border-black/10 hover:scale-105"
            ])}
            onClick={() => dispatch(setColorSelection(color))}
            title={color.name}
          >
            {colorSelection.code === color.code && (
              <IoMdCheckmark className={`text-xs ${
                color.code === "#FFFFFF" || color.code === "#FAF3F0" || color.code === "#E0F2FE" 
                  ? "text-black" 
                  : "text-white"
              }`} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorSelection;
