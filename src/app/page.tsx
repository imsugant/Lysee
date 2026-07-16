import ProductListSec from "@/components/common/ProductListSec";
import Hero from "@/components/homepage/Hero";
import Reviews from "@/components/homepage/Reviews";
import InstagramFeed from "@/components/homepage/InstagramFeed";
import CustomizeSection from "@/components/homepage/CustomizeSection";
import {
  newArrivalsData,
  topSellingData,
  relatedProductData,
  reviewsData,
} from "@/lib/productData";
import { ROUTES } from "@/lib/routes";

export default function Home() {
  return (
    <>
      {/* 1. Cinematic Luxury Hero (T-shirt Customizer included) */}
      <Hero />
      
      {/* Main Structural Container utilizing clean, consistent section spacing */}
      <main className="w-full flex flex-col">
        {/* 2. New Arrivals (Smooth Scroll Anchor) */}
        <ProductListSec
          id="new-arrivals"
          title="New Arrivals"
          data={newArrivalsData}
          viewAllLink={`${ROUTES.SHOP}?sort=newest`}
        />

        {/* 3. Trending Animated Carousel */}
        <ProductListSec
          title="Trending Now"
          data={relatedProductData}
          viewAllLink="/shop?sort=trending"
        />

        {/* 4. Premium Editorial Customization Section (Bespoke Explainers) */}
        <CustomizeSection />

        {/* 5. Best Sellers Animated Carousel */}
        <ProductListSec
          title="Best Sellers"
          data={topSellingData}
          viewAllLink="/shop?sort=popular"
        />

        {/* 6. Premium Social Media Masonry Showcase */}
        <InstagramFeed />

        {/* 7. Customer Testimonials */}
        <Reviews data={reviewsData} />
      </main>
    </>
  );
}
