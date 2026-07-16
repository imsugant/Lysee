import {
  allProducts,
  relatedProductData,
} from "@/lib/productData";
import ProductListSec from "@/components/common/ProductListSec";
import BreadcrumbProduct from "@/components/product-page/BreadcrumbProduct";
import Header from "@/components/product-page/Header";
import Tabs from "@/components/product-page/Tabs";
import RecentlyViewed from "@/components/product-page/RecentlyViewed";
import { Product } from "@/types/product.types";
import { notFound } from "next/navigation";

const data: Product[] = allProducts;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const resolvedParams = await params;
  const productData = data.find(
    (product) => product.id === Number(resolvedParams.slug[0])
  );

  if (!productData?.title) {
    notFound();
  }

  return (
    <main>
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        <hr className="h-[1px] border-t-black/10 mb-5 sm:mb-6" />
        <BreadcrumbProduct title={productData?.title ?? "product"} />
        <section className="mb-11">
          <Header data={productData} />
        </section>
        <Tabs product={productData} />
      </div>
      <div className="mb-[50px] sm:my-16">
        <ProductListSec title="Related Products" data={relatedProductData} />
      </div>
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        <RecentlyViewed currentProductId={productData.id} />
      </div>
    </main>
  );
}
