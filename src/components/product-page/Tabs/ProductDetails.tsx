import React from "react";
import { Product } from "@/types/product.types";

type ProductDetailsProps = {
  product: Product;
};

const ProductDetails = ({ product }: ProductDetailsProps) => {
  const specsData = [
    {
      label: "Fabric",
      value: product.fabric ?? "Coming Soon",
    },
    {
      label: "GSM",
      value: product.gsm ? `${product.gsm} GSM` : "Coming Soon",
    },
    {
      label: "Print Type",
      value: product.printType ?? "Coming Soon",
    },
    {
      label: "Fit",
      value: product.fit ?? "Coming Soon",
    },
    {
      label: "Material",
      value: product.material ?? "Coming Soon",
    },
    {
      label: "Wash Care",
      value: product.washCare ?? "Coming Soon",
    },
    {
      label: "Country of Origin",
      value: product.countryOfOrigin ?? "Coming Soon",
    },
  ];

  return (
    <>
      {specsData.map((item, i) => (
        <div className="grid grid-cols-3 border-b border-black/5 last:border-b-0" key={i}>
          <div>
            <p className="text-sm py-3 w-full leading-7 lg:py-4 pr-2 text-neutral-500 font-normal">
              {item.label}
            </p>
          </div>
          <div className="col-span-2 py-3 lg:py-4">
            <p className="text-sm w-full leading-7 text-neutral-800 font-medium">
              {item.value}
            </p>
          </div>
        </div>
      ))}
    </>
  );
};

export default ProductDetails;

