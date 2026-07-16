"use client";

import BreadcrumbCart from "@/components/cart-page/BreadcrumbCart";
import ProductCard from "@/components/cart-page/ProductCard";
import { Button } from "@/components/ui/button";
import InputGroup from "@/components/ui/input-group";
import { cn, formatPrice } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import { FaArrowRight } from "react-icons/fa6";
import { MdOutlineLocalOffer } from "react-icons/md";
import { TbBasketExclamation } from "react-icons/tb";
import React, { useState } from "react";
import { RootState } from "@/lib/store";
import { useAppSelector } from "@/lib/hooks/redux";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { relatedProductData } from "@/lib/productData";
import ProductListSec from "@/components/common/ProductListSec";
import { PRICING } from "@/lib/pricing";
import { ROUTES } from "@/lib/routes";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShieldCheck, Lock } from "lucide-react";
import { validateCouponAction } from "@/app/actions/coupon.actions";


export default function CartPage() {
  const router = useRouter();
  const { cart } = useAppSelector(
    (state: RootState) => state.carts
  );

  const [promoCode, setPromoCode] = useState("");
  const [couponDiscountAmount, setCouponDiscountAmount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  const rawSubtotal = cart?.items.reduce((acc, item) => acc + item.price * item.quantity, 0) || 0;
  const finalPriceProductSum = cart?.items.reduce((acc, item) => {
    const finalItemPrice = item.discount.percentage > 0
      ? item.price - (item.price * item.discount.percentage) / 100
      : item.discount.amount > 0
      ? item.price - item.discount.amount
      : item.price;
    return acc + finalItemPrice * item.quantity;
  }, 0) || 0;

  const itemDiscounts = rawSubtotal - finalPriceProductSum;
  const totalAfterDiscount = finalPriceProductSum - couponDiscountAmount;
  const isFreeShipping = totalAfterDiscount >= PRICING.FREE_SHIPPING_THRESHOLD;
  const shippingFee = cart && cart.items.length > 0 && !isFreeShipping ? PRICING.SHIPPING_CHARGE : 0;
  const finalTotalAmount = totalAfterDiscount + shippingFee;

  const amountNeeded = PRICING.FREE_SHIPPING_THRESHOLD - totalAfterDiscount;
  const progressPercent = Math.min((totalAfterDiscount / PRICING.FREE_SHIPPING_THRESHOLD) * 100, 100);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await validateCouponAction({
      code: promoCode,
      order_total: finalPriceProductSum,
    });

    if (response.success) {
      const couponData = response.data;
      if (!couponData) {
        setCouponDiscountAmount(0);
        setCouponError("Coupon validation failed.");
        setCouponSuccess("");
        return;
      }
      setCouponDiscountAmount(couponData.discountTotal);
      setCouponSuccess(`${couponData.code} applied successfully.`);
      setCouponError("");
    } else {
      setCouponDiscountAmount(0);
      setCouponError(response.error || "Coupon validation failed.");
      setCouponSuccess("");
    }
  };

  return (
    <main className="pb-20 text-black">
      <div className="max-w-frame mx-auto px-6 xl:px-0">
        <hr className="h-[1px] border-t-black/10 mb-5 sm:mb-6" />
        <BreadcrumbCart />
        <h3 className={cn([satoshi.className, "text-3xl font-bold uppercase tracking-wider mb-8"])}>
          Your Cart
        </h3>

        {cart && cart.items.length > 0 ? (
          <>
            {/* Free Shipping Progress Bar */}
            <div className="w-full bg-[#FAF9F6] border border-black/5 p-5 mb-8 rounded-none">
              <div className="flex justify-between items-center text-xs md:text-sm mb-2.5 font-semibold">
                {isFreeShipping ? (
                  <span className="text-black uppercase tracking-wider">Congratulations! You qualify for <strong>Free Standard Shipping</strong>.</span>
                ) : (
                  <span className="text-black/60 uppercase tracking-wider">
                    Add <strong>{formatPrice(amountNeeded)}</strong> more to unlock <strong>Free Standard Delivery</strong>.
                  </span>
                )}
                <span className="text-black/60 font-semibold">{Math.round(progressPercent)}%</span>
              </div>
              <div className="w-full bg-black/5 h-1.5 rounded-none overflow-hidden">
                <div 
                  className="bg-black h-full transition-all duration-500 ease-out" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-8 items-start">
              {/* Items List */}
              <div className="w-full p-4 md:p-6 flex-col space-y-4 rounded-none border border-black/10">
                {cart?.items.map((product, idx, arr) => (
                  <React.Fragment key={idx}>
                    <ProductCard data={product} />
                    {arr.length - 1 !== idx && (
                      <hr className="border-t-black/5" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Order Summary Box */}
              <div className="w-full lg:max-w-[440px] p-5 md:p-6 flex-col space-y-5 rounded-none border border-black/10 bg-[#FAF9F6] lg:sticky lg:top-28">
                <h6 className="text-sm font-bold text-black uppercase tracking-widest pb-3 border-b border-black/5">
                  Order Summary
                </h6>
                <div className="flex flex-col space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-black/50 font-medium uppercase tracking-wider">Subtotal</span>
                    <span className="text-black font-semibold">{formatPrice(rawSubtotal)}</span>
                  </div>
                  
                  {itemDiscounts > 0 && (
                    <div className="flex items-center justify-between text-black">
                      <span className="text-black/50 font-medium uppercase tracking-wider">Product Discount</span>
                      <span className="font-semibold">-{formatPrice(itemDiscounts)}</span>
                    </div>
                  )}

                  {couponDiscountAmount > 0 && (
                    <div className="flex items-center justify-between text-black">
                      <span className="text-black/50 font-medium uppercase tracking-wider">Coupon Discount</span>
                      <span className="font-semibold">-{formatPrice(couponDiscountAmount)}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-black/50 font-medium uppercase tracking-wider">Delivery Fee</span>
                    <span className="text-black font-semibold">
                      {shippingFee === 0 ? "Free" : formatPrice(shippingFee)}
                    </span>
                  </div>

                  <hr className="border-t-black/10" />

                  <div className="flex items-center justify-between">
                    <span className="text-black font-bold uppercase tracking-widest">Total (GST Included)</span>
                    <span className="text-lg font-bold text-black">
                      {formatPrice(finalTotalAmount)}
                    </span>
                  </div>
                </div>

                {/* Promo Code Input Form inside Accordion */}
                <Accordion type="single" collapsible className="w-full border-t border-b border-black/5">
                  <AccordionItem value="promo" className="border-b-0">
                    <AccordionTrigger className="text-[10px] uppercase tracking-widest font-bold text-black/70 hover:no-underline py-3">
                      Apply Promo / Gift Card
                    </AccordionTrigger>
                    <AccordionContent className="pt-1 pb-3 text-black">
                      <form onSubmit={handleApplyCoupon} className="flex flex-col space-y-2">
                        <div className="flex space-x-2">
                          <InputGroup className="bg-white border border-black/10 rounded-none w-full">
                            <InputGroup.Text>
                              <MdOutlineLocalOffer className="text-black/40 text-lg" />
                            </InputGroup.Text>
                            <InputGroup.Input
                              type="text"
                              name="code"
                              value={promoCode}
                              onChange={(e) => setPromoCode(e.target.value)}
                              placeholder="e.g. LYSEE20"
                              className="bg-transparent placeholder:text-black/30 text-xs focus:outline-none focus:ring-0 rounded-none w-full py-2"
                            />
                          </InputGroup>
                          <Button
                            type="submit"
                            className="bg-black hover:bg-black/90 text-white rounded-none text-[10px] uppercase tracking-widest font-semibold px-4 py-2"
                          >
                            Apply
                          </Button>
                        </div>
                        {couponError && <span className="text-[10px] text-red-600 font-semibold">{couponError}</span>}
                        {couponSuccess && <span className="text-[10px] text-black font-semibold">{couponSuccess}</span>}
                      </form>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Button
                  type="button"
                  onClick={() => router.push(ROUTES.CHECKOUT)}
                  className="w-full py-4 bg-black text-white hover:bg-black/90 uppercase tracking-widest text-xs font-bold rounded-none flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Checkout</span>
                  <FaArrowRight className="text-xs" />
                </Button>

                {/* Trust Badges */}
                <div className="pt-4 border-t border-black/5 flex flex-col space-y-2 text-[10px] text-black/40 uppercase tracking-widest font-semibold leading-none">
                  <div className="flex items-center space-x-2.5">
                    <ShieldCheck className="w-4 h-4 text-black/30" />
                    <span>SSL Secure Checkout</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Lock className="w-4 h-4 text-black/30" />
                    <span>Encrypted Transactions</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations Section */}
            <div className="mt-20">
              <ProductListSec 
                title="Recommended For You" 
                data={relatedProductData} 
              />
            </div>
          </>
        ) : (
          <div className="flex items-center flex-col text-gray-300 mt-24 py-10">
            <TbBasketExclamation strokeWidth={1} className="text-7xl mb-4 text-black/10" />
            <span className="block mb-6 text-black/60 font-medium">Your shopping cart is currently empty.</span>
            <Button className="bg-black text-white px-8 py-3 rounded-none uppercase tracking-widest text-xs font-bold" asChild>
              <Link href={ROUTES.SHOP}>Continue Shopping</Link>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
