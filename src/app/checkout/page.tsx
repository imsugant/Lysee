"use client";

import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { clearCart } from "@/lib/features/carts/cartsSlice";
import { formatPrice, cn } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ShieldCheck, CreditCard, Smartphone, Building, Truck } from "lucide-react";
import { PRICING } from "@/lib/pricing";
import { ROUTES } from "@/lib/routes";
import { createPaymentSessionAction, verifyPaymentAction } from "@/app/actions/payment.actions";


export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { cart, adjustedTotalPrice } = useAppSelector(
    (state: RootState) => state.carts
  );

  // Form states
  const [activeTab, setActiveTab] = useState<"guest" | "login">("guest");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [houseFlat, setHouseFlat] = useState("");
  const [street, setStreet] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [addressState, setAddressState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [gstInvoice, setGstInvoice] = useState(false);
  const [gstin, setGstin] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "netbanking" | "wallet">("upi");
  const [upiProvider, setUpiProvider] = useState<"gpay" | "phonepe" | "paytm">("gpay");

  // Status states
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Validate form
  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!email || !/\S+@\S+\.\S+/.test(email)) tempErrors.email = "Please enter a valid email address.";
    if (!fullName.trim()) tempErrors.fullName = "Full name is required.";
    
    // 10 digits validation for Indian phone numbers
    if (!phoneNumber || !/^[6-9]\d{9}$/.test(phoneNumber)) {
      tempErrors.phoneNumber = "Please enter a valid 10-digit Indian phone number.";
    }
    
    if (!houseFlat.trim()) tempErrors.houseFlat = "House/Flat number is required.";
    if (!street.trim()) tempErrors.street = "Street address is required.";
    if (!area.trim()) tempErrors.area = "Area/Locality is required.";
    if (!city.trim()) tempErrors.city = "City is required.";
    if (!addressState.trim()) tempErrors.addressState = "State is required.";
    
    // 6 digits PIN Code check
    if (!pinCode || !/^\d{6}$/.test(pinCode)) {
      tempErrors.pinCode = "Please enter a valid 6-digit PIN code.";
    }

    if (gstInvoice) {
      if (!gstin || !/^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/.test(gstin.toUpperCase())) {
        tempErrors.gstin = "Please enter a valid 15-character GSTIN format.";
      }
      if (!companyName.trim()) tempErrors.companyName = "Company name is required for GST Invoice.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const loadRazorpayScript = async () => {
    if (typeof window === "undefined") return false;
    if ((window as Window & { Razorpay?: unknown }).Razorpay) return true;

    return new Promise<boolean>((resolve) => {
      const existingScript = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(true), { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!cart || cart.items.length === 0) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const razorpayMethod = paymentMethod === "wallet" ? "wallet" : paymentMethod;
      const paymentItems = cart.items.map((item) => ({
        variant_id: String(item.id),
        quantity: item.quantity,
        price: item.price,
      }));

      const sessionResult = await createPaymentSessionAction({
        items: paymentItems,
        payment_method: razorpayMethod,
        address: {
          name: fullName,
          phone: phoneNumber,
          flat: houseFlat,
          street,
          area,
          city,
          state: addressState,
          country: "India",
          pin_code: pinCode,
          is_default: true,
          gst_number: gstInvoice ? gstin : null,
        },
      });

      if (!sessionResult.success) {
        throw new Error(sessionResult.error);
      }

      const sessionData = sessionResult.data;
      if (!sessionData) {
        throw new Error("Payment session could not be created.");
      }

      const { order, razorpayOrder, keyId } = sessionData;
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error("Unable to load Razorpay checkout.");
      }

      const RazorpayCtor = (window as unknown as { Razorpay: any }).Razorpay;
      const razorpay = new RazorpayCtor({
        key: keyId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: "LYSEE",
        description: `Order ${order.order_number}`,
        order_id: razorpayOrder.id,
        prefill: {
          name: fullName,
          email,
          contact: phoneNumber,
        },
        theme: {
          color: "#111111",
        },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          try {
            const verification = await verifyPaymentAction({
              order_id: order.id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (!verification.success) {
              throw new Error(verification.error);
            }

            setOrderId(order.order_number);
            setOrderSuccess(true);
            dispatch(clearCart());
          } catch (verificationError) {
            setSubmitError(verificationError instanceof Error ? verificationError.message : "Payment verification failed.");
          } finally {
            setIsSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsSubmitting(false);
          },
        },
      });

      razorpay.on("payment.failed", () => {
        setSubmitError("Payment failed. You can retry from the order screen.");
        setIsSubmitting(false);
      });

      razorpay.open();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Transaction failed.");
      setIsSubmitting(false);
    }
  };

  // Pricing thresholds from central config
  const isFreeShipping = adjustedTotalPrice >= PRICING.FREE_SHIPPING_THRESHOLD;
  const shippingFee = isFreeShipping ? 0 : PRICING.SHIPPING_CHARGE;
  const finalTotal = adjustedTotalPrice + shippingFee;

  return (
    <main className="pb-24 pt-6">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        <h2 className={cn([satoshi.className, "text-2xl md:text-3xl font-bold uppercase tracking-wider mb-8 text-black"])}>
          Secure Checkout
        </h2>

        {!orderSuccess ? (
          <div className="flex flex-col lg:flex-row lg:space-x-12 items-start">
            {/* Checkout Form */}
            <form onSubmit={handlePlaceOrder} className="w-full lg:flex-1 space-y-8">
              {/* Account / Tabs */}
              <div className="border border-black/10 rounded-[8px] p-5 bg-[#FAF9F6]">
                <span className="text-xs uppercase tracking-widest text-black/50 font-bold block mb-4">Customer Account</span>
                <div className="flex border-b border-black/10 mb-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab("guest")}
                    className={cn([
                      "flex-1 pb-3 text-xs uppercase tracking-wider font-semibold border-b-2 text-center transition-all",
                      activeTab === "guest" ? "border-black text-black" : "border-transparent text-black/40",
                    ])}
                  >
                    Checkout as Guest
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("login")}
                    className={cn([
                      "flex-1 pb-3 text-xs uppercase tracking-wider font-semibold border-b-2 text-center transition-all",
                      activeTab === "login" ? "border-black text-black" : "border-transparent text-black/40",
                    ])}
                  >
                    Sign In
                  </button>
                </div>

                {activeTab === "guest" ? (
                  <div className="space-y-3">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. contact@lysee.in"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.email && <span className="text-xs text-red-600 font-medium">{errors.email}</span>}
                  </div>
                ) : (
                  <div className="space-y-3 py-2 text-center">
                    <p className="text-sm text-black/60">Already have an account? Sign in for saved addresses and fast checkout.</p>
                    <button type="button" className="text-xs uppercase tracking-widest font-bold underline text-black">Sign In Now</button>
                  </div>
                )}
              </div>

              {/* Shipping Address (Indian Standard fields) */}
              <div className="border border-black/10 rounded-[8px] p-5 bg-white space-y-4">
                <span className="text-xs uppercase tracking-widest text-black/50 font-bold block mb-2">Shipping Details</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Full Name</label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter full name"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.fullName && <span className="text-xs text-red-600 font-medium">{errors.fullName}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Phone Number</label>
                    <div className="flex items-center">
                      <span className="bg-[#F5F5F5] border border-r-0 border-black/10 text-sm px-3 py-2.5 text-black/60 font-medium">+91</span>
                      <input
                        type="text"
                        maxLength={10}
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                        placeholder="10-digit mobile number"
                        className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                      />
                    </div>
                    {errors.phoneNumber && <span className="text-xs text-red-600 font-medium">{errors.phoneNumber}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Flat / House / Building</label>
                    <input
                      type="text"
                      value={houseFlat}
                      onChange={(e) => setHouseFlat(e.target.value)}
                      placeholder="Flat no., Building name"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.houseFlat && <span className="text-xs text-red-600 font-medium">{errors.houseFlat}</span>}
                  </div>

                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Street / Lane</label>
                    <input
                      type="text"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Street name, Lane"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.street && <span className="text-xs text-red-600 font-medium">{errors.street}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Area / Locality</label>
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="Area, Locality"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.area && <span className="text-xs text-red-600 font-medium">{errors.area}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.city && <span className="text-xs text-red-600 font-medium">{errors.city}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">State</label>
                    <input
                      type="text"
                      value={addressState}
                      onChange={(e) => setAddressState(e.target.value)}
                      placeholder="State"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.addressState && <span className="text-xs text-red-600 font-medium">{errors.addressState}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">PIN Code</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ""))}
                      placeholder="e.g. 110001"
                      className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                    />
                    {errors.pinCode && <span className="text-xs text-red-600 font-medium">{errors.pinCode}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Country</label>
                    <input
                      type="text"
                      value="India"
                      disabled
                      className="bg-[#F5F5F5] border border-black/10 text-sm px-3.5 py-2.5 w-full text-black/60 font-semibold"
                    />
                  </div>
                </div>
              </div>

              {/* GST Support */}
              <div className="border border-black/10 rounded-[8px] p-5 bg-[#FAF9F6]">
                <div className="flex items-center space-x-2.5 mb-4">
                  <input
                    type="checkbox"
                    id="gst-checkbox"
                    checked={gstInvoice}
                    onChange={(e) => setGstInvoice(e.target.checked)}
                    className="w-4 h-4 accent-black"
                  />
                  <label htmlFor="gst-checkbox" className="text-xs uppercase tracking-wider font-bold text-black cursor-pointer select-none">
                    Claim GST Invoice (Optional)
                  </label>
                </div>

                {gstInvoice && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-black/10 animate-in fade-in duration-300">
                    <div className="space-y-1.5">
                      <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">GSTIN</label>
                      <input
                        type="text"
                        maxLength={15}
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value.toUpperCase())}
                        placeholder="e.g. 22AAAAA1111A1Z1"
                        className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                      />
                      {errors.gstin && <span className="text-xs text-red-600 font-medium">{errors.gstin}</span>}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Company Name</label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Enter registered business name"
                        className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                      />
                      {errors.companyName && <span className="text-xs text-red-600 font-medium">{errors.companyName}</span>}
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Methods */}
              <div className="border border-black/10 rounded-[8px] p-5 bg-white space-y-4">
                <span className="text-xs uppercase tracking-widest text-black/50 font-bold block mb-2">Payment Selection</span>
                
                <div className="flex flex-col space-y-3">
                  {/* UPI Selector */}
                  <label className={cn([
                    "border p-4 flex flex-col space-y-3 cursor-pointer transition-all",
                    paymentMethod === "upi" ? "border-black bg-[#FAF9F6]" : "border-black/10 hover:border-black/30"
                  ])}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "upi"}
                          onChange={() => setPaymentMethod("upi")}
                          className="w-4 h-4 accent-black"
                        />
                        <span className="text-sm font-semibold uppercase tracking-wider">UPI / Instant Payments</span>
                      </div>
                      <Smartphone className="w-5 h-5 text-black/50" />
                    </div>
                    {paymentMethod === "upi" && (
                      <div className="flex space-x-3 pt-3 border-t border-black/5 animate-in fade-in duration-300">
                        {["gpay", "phonepe", "paytm"].map((provider) => (
                          <button
                            key={provider}
                            type="button"
                            onClick={() => setUpiProvider(provider as any)}
                            className={cn([
                              "flex-1 py-2 px-3 border text-xs font-semibold uppercase tracking-wider rounded transition-all",
                              upiProvider === provider ? "border-black bg-black text-white" : "border-black/10 hover:border-black/30 text-black/60"
                            ])}
                          >
                            {provider === "gpay" ? "Google Pay" : provider === "phonepe" ? "PhonePe" : "Paytm"}
                          </button>
                        ))}
                      </div>
                    )}
                  </label>

                  {/* Cards Selector */}
                  <label className={cn([
                    "border p-4 flex flex-col space-y-3 cursor-pointer transition-all",
                    paymentMethod === "card" ? "border-black bg-[#FAF9F6]" : "border-black/10 hover:border-black/30"
                  ])}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "card"}
                          onChange={() => setPaymentMethod("card")}
                          className="w-4 h-4 accent-black"
                        />
                        <span className="text-sm font-semibold uppercase tracking-wider">Credit / Debit Card</span>
                      </div>
                      <CreditCard className="w-5 h-5 text-black/50" />
                    </div>
                    {paymentMethod === "card" && (
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-black/5 animate-in fade-in duration-300">
                        <input
                          type="text"
                          placeholder="Card Number"
                          className="col-span-2 bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                        />
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                        />
                        <input
                          type="password"
                          placeholder="CVV"
                          className="bg-white border border-black/10 text-sm px-3.5 py-2.5 w-full focus:outline-none focus:border-black"
                        />
                      </div>
                    )}
                  </label>

                  {/* Netbanking */}
                  <label className={cn([
                    "border p-4 flex items-center justify-between cursor-pointer transition-all",
                    paymentMethod === "netbanking" ? "border-black bg-[#FAF9F6]" : "border-black/10 hover:border-black/30"
                  ])}>
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === "netbanking"}
                        onChange={() => setPaymentMethod("netbanking")}
                        className="w-4 h-4 accent-black"
                      />
                      <span className="text-sm font-semibold uppercase tracking-wider">Net Banking</span>
                    </div>
                    <Building className="w-5 h-5 text-black/50" />
                  </label>

                  {/* Cash on Delivery */}
                  <label className={cn([
                    "border p-4 flex items-center justify-between cursor-pointer transition-all",
                    paymentMethod === "wallet" ? "border-black bg-[#FAF9F6]" : "border-black/10 hover:border-black/30"
                  ])}>
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="payment"
                            checked={paymentMethod === "wallet"}
                            onChange={() => setPaymentMethod("wallet")}
                        className="w-4 h-4 accent-black"
                      />
                          <span className="text-sm font-semibold uppercase tracking-wider">Wallets / Digital Wallets</span>
                    </div>
                    <Truck className="w-5 h-5 text-black/50" />
                  </label>
                </div>
              </div>
            </form>

            {/* Sidebar Review and Checkout Details */}
            <div className="w-full lg:max-w-[440px] mt-8 lg:mt-0 flex-col space-y-6">
              <div className="border border-black/10 rounded-[8px] p-5 bg-[#FAF9F6] space-y-5">
                <span className="text-xs uppercase tracking-widest text-black/50 font-bold block mb-2">Order Breakdown</span>
                
                {/* Cart products review */}
                {cart && cart.items.length > 0 ? (
                  <div className="flex flex-col space-y-3 max-h-[220px] overflow-y-auto pr-1">
                    {cart.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-xs text-black/80 font-medium">
                        <span className="truncate max-w-[200px]">{item.name} <strong className="text-[10px] text-black/50">x{item.quantity}</strong></span>
                        <span>{formatPrice((item.price * (item.discount.percentage > 0 ? (1 - item.discount.percentage / 100) : 1)) * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-black/50">Your cart is empty.</span>
                )}
                
                <hr className="border-t-black/10" />

                <div className="flex flex-col space-y-3 text-sm">
                  <div className="flex justify-between items-center text-black/60 font-medium">
                    <span>Subtotal</span>
                    <span>{formatPrice(adjustedTotalPrice)}</span>
                  </div>
                  <div className="flex justify-between items-center text-black/60 font-medium">
                    <span>Shipping Charges</span>
                    <span>{shippingFee === 0 ? "Free" : formatPrice(shippingFee)}</span>
                  </div>
                  <hr className="border-t-black/10" />
                  <div className="flex justify-between items-center font-bold text-black uppercase tracking-wider">
                    <span>Total Amount</span>
                    <span className="text-lg">{formatPrice(finalTotal)}</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !cart || cart.items.length === 0}
                onClick={handlePlaceOrder}
                className="w-full bg-black text-white hover:bg-black/90 tracking-widest uppercase text-xs font-bold py-4.5 rounded transition-all flex items-center justify-center space-x-2"
              >
                {isSubmitting ? "Processing Transaction..." : `Pay & Place Order (${formatPrice(finalTotal)})`}
              </button>
              {submitError && <p className="text-xs text-red-600 font-medium text-center">{submitError}</p>}

              <div className="flex justify-center space-x-6 text-[10px] text-black/50 tracking-wider uppercase font-semibold">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-black/40" />
                  <span>100% Safe Payments</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-black/40" />
                  <span>SSL Encrypted</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Order success splash */
          <div className="max-w-xl mx-auto border border-black/10 rounded-[8px] p-8 text-center bg-[#FAF9F6] flex flex-col items-center space-y-6 my-12 animate-in zoom-in-95 duration-500">
            <CheckCircle2 className="w-16 h-16 text-black" />
            <h3 className={cn([satoshi.className, "text-2xl font-bold uppercase tracking-widest text-black"])}>Order Confirmed</h3>
            <p className="text-sm text-black/60 leading-relaxed max-w-sm">
              Thank you for shopping at LYSEE. Your order has been registered under ID <strong>{orderId}</strong>.
            </p>
            <p className="text-xs text-black/50 leading-relaxed">
              An email confirmation, invoice receipt, and standard SMS tracking updates via Delhivery will be sent to your contact details shortly.
            </p>
            <hr className="w-full border-t-black/10" />
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <Button asChild className="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-none">
                <Link href={`${ROUTES.ACCOUNT}?tab=orders`}>Track Order Details</Link>
              </Button>
              <Button variant="outline" asChild className="border border-black text-black px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-none">
                <Link href={ROUTES.SHOP}>Continue Shopping</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
