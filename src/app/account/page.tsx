"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { RootState } from "@/lib/store";
import { toggleWishlist } from "@/lib/features/wishlist/wishlistSlice";
import { formatPrice, cn, formatDate } from "@/lib/utils";
import { satoshi } from "@/styles/fonts";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  User, Package, Heart, MapPin, Tag, Bell, Settings,
  ShieldAlert, LogOut, CheckCircle2, ChevronRight, Truck, RefreshCw
} from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { BRAND } from "@/lib/brand";

type OrderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  srcUrl: string;
};

type Order = {
  id: string;
  date: string;
  total: number;
  status: "delivered" | "in-transit" | "cancelled" | "returned";
  items: OrderItem[];
  trackingStep: number; // 1: Ordered, 2: Shipped, 3: In Transit, 4: Delivered
};

const mockOrders: Order[] = [
  {
    id: "LYS-982741",
    date: "2026-07-12",
    total: 242,
    status: "in-transit",
    trackingStep: 3,
    items: [
      {
        id: 12,
        name: "Aesthetic Polo Knit Shirt",
        price: 242,
        quantity: 1,
        srcUrl: "/images/pic12.png"
      }
    ]
  },
  {
    id: "LYS-871625",
    date: "2026-06-28",
    total: 380,
    status: "delivered",
    trackingStep: 4,
    items: [
      {
        id: 1,
        name: "Minimalist Tape T-shirt",
        price: 120,
        quantity: 1,
        srcUrl: "/images/pic1.png"
      },
      {
        id: 2,
        name: "Premium Raw Denim Jeans",
        price: 260,
        quantity: 1,
        srcUrl: "/images/pic2.png"
      }
    ]
  }
];

function AccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();

  // Active tab state (defaults to dashboard)
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [prevTabParam, setPrevTabParam] = useState<string | null>(null);

  const tabParam = searchParams.get("tab");
  if (tabParam !== prevTabParam) {
    setPrevTabParam(tabParam);
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }

  // Wishlist items from redux
  const wishlistItems = useAppSelector(
    (state: RootState) => state.wishlist?.items || []
  );

  // Address states
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: "Ananya Sharma",
      phone: "+91 9999988888",
      flat: "402, Signature Heights",
      street: "Road No. 12, Banjara Hills",
      area: "Banjara Hills",
      city: "Hyderabad",
      state: "Telangana",
      pinCode: "500034",
      isDefault: true
    }
  ]);

  // Return flow states
  const [returnOrderId, setReturnOrderId] = useState<string | null>(null);
  const [returnSuccess, setReturnSuccess] = useState(false);

  const handleToggleWishlist = (product: any) => {
    dispatch(toggleWishlist(product));
  };

  const handleRequestReturn = (orderId: string) => {
    setReturnOrderId(orderId);
  };

  const submitReturnRequest = () => {
    // Process mock return request
    setReturnSuccess(true);
    setTimeout(() => {
      setReturnSuccess(false);
      setReturnOrderId(null);
      alert("Return Request Registered Successfully. Our pickup executive will visit your address for verification within 48 hours.");
    }, 1000);
  };

  return (
    <main className="pb-24 pt-6">
      <div className="max-w-frame mx-auto px-4 xl:px-0">
        <div className="flex flex-col lg:flex-row lg:space-x-10 items-start">
          
          {/* Sidebar */}
          <aside className="w-full lg:max-w-[280px] bg-[#FAF9F6] border border-black/5 rounded-none p-5 flex flex-col space-y-2 flex-shrink-0 mb-8 lg:mb-0">
            <div className="flex items-center space-x-3 mb-6 p-1">
              <div className="w-11 h-11 rounded-none bg-black text-white font-bold flex items-center justify-center text-sm tracking-wider">
                AS
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-black">Ananya Sharma</span>
                <span className="text-xs text-black/50">ananya@lysee.in</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab("dashboard")}
              className={cn([
                "flex items-center space-x-3 w-full py-3 px-4 text-xs font-bold uppercase tracking-wider transition-all rounded",
                activeTab === "dashboard" ? "bg-black text-white" : "text-black/60 hover:bg-black/5"
              ])}
            >
              <User className="w-4 h-4" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("orders")}
              className={cn([
                "flex items-center space-x-3 w-full py-3 px-4 text-xs font-bold uppercase tracking-wider transition-all rounded",
                activeTab === "orders" ? "bg-black text-white" : "text-black/60 hover:bg-black/5"
              ])}
            >
              <Package className="w-4 h-4" />
              <span>Orders & Returns</span>
            </button>

            <button
              onClick={() => setActiveTab("wishlist")}
              className={cn([
                "flex items-center space-x-3 w-full py-3 px-4 text-xs font-bold uppercase tracking-wider transition-all rounded",
                activeTab === "wishlist" ? "bg-black text-white" : "text-black/60 hover:bg-black/5"
              ])}
            >
              <Heart className="w-4 h-4" />
              <span>Wishlist ({wishlistItems.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("addresses")}
              className={cn([
                "flex items-center space-x-3 w-full py-3 px-4 text-xs font-bold uppercase tracking-wider transition-all rounded",
                activeTab === "addresses" ? "bg-black text-white" : "text-black/60 hover:bg-black/5"
              ])}
            >
              <MapPin className="w-4 h-4" />
              <span>Addresses</span>
            </button>

            <button
              onClick={() => setActiveTab("coupons")}
              className={cn([
                "flex items-center space-x-3 w-full py-3 px-4 text-xs font-bold uppercase tracking-wider transition-all rounded",
                activeTab === "coupons" ? "bg-black text-white" : "text-black/60 hover:bg-black/5"
              ])}
            >
              <Tag className="w-4 h-4" />
              <span>Coupons & Offers</span>
            </button>

            <hr className="border-t-black/5 my-3" />

            <button
              onClick={() => {
                alert("Logged out successfully");
                router.push("/");
              }}
              className="flex items-center space-x-3 w-full py-3 px-4 text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 transition-all rounded"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </aside>

          {/* Tab Contents */}
          <section className="flex-1 w-full bg-white border border-black/10 rounded-none p-6 min-h-[480px]">
            
            {/* Dashboard Tab */}
            {activeTab === "dashboard" && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="border-b border-black/5 pb-4">
                  <h3 className={cn([satoshi.className, "text-xl font-bold uppercase tracking-wider text-black"])}>Welcome Back, Ananya</h3>
                  <p className="text-xs text-black/50 mt-1">Here is a quick overview of your profile activities and default settings.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Recent Activity Card */}
                  <div className="border border-black/10 rounded-none p-5 space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-black/50 font-bold block">Recent Order Status</span>
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-black/5 flex items-center justify-center flex-shrink-0">
                        <Truck className="w-5 h-5 text-black" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-black">Order #LYS-982741</span>
                        <span className="text-xs text-black/60 mt-0.5">Status: In Transit (Standard Shipping)</span>
                        <button onClick={() => setActiveTab("orders")} className="text-xs text-black font-bold uppercase tracking-wider underline mt-2.5 text-left">
                          Track Shipment
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Default Address */}
                  <div className="border border-black/10 rounded-none p-5 space-y-4">
                    <span className="text-[10px] uppercase tracking-widest text-black/50 font-bold block">Default Delivery Address</span>
                    {addresses.length > 0 ? (
                      <div className="text-xs text-black/70 space-y-1">
                        <strong className="text-black text-sm block mb-1 font-semibold">{addresses[0].name}</strong>
                        <div>{addresses[0].flat}, {addresses[0].street}</div>
                        <div>{addresses[0].area}, {addresses[0].city}</div>
                        <div>{addresses[0].state} - {addresses[0].pinCode}</div>
                        <div className="pt-2 font-medium text-black/50">Phone: {addresses[0].phone}</div>
                      </div>
                    ) : (
                      <span className="text-xs text-black/50">No saved addresses.</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Orders & Returns Tab */}
            {activeTab === "orders" && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="border-b border-black/5 pb-4">
                  <h3 className={cn([satoshi.className, "text-xl font-bold uppercase tracking-wider text-black"])}>Your Orders</h3>
                  <p className="text-xs text-black/50 mt-1">Review purchase history, courier tracking, and return registrations.</p>
                </div>

                <div className="flex flex-col space-y-6">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="border border-black/10 rounded-[8px] p-5 space-y-5">
                      <div className="flex flex-wrap justify-between items-center bg-[#FAF9F6] -mx-5 -mt-5 p-4 border-b border-black/5 rounded-t-[8px] gap-2">
                        <div className="flex items-center space-x-5 text-xs text-black/60 font-semibold">
                          <div>
                            <span className="block uppercase tracking-wider text-[9px] text-black/40">Order ID</span>
                            <span className="text-black">{order.id}</span>
                          </div>
                          <div>
                            <span className="block uppercase tracking-wider text-[9px] text-black/40">Placed On</span>
                            <span className="text-black">{formatDate(order.date)}</span>
                          </div>
                          <div>
                            <span className="block uppercase tracking-wider text-[9px] text-black/40">Total</span>
                            <span className="text-black">{formatPrice(order.total)}</span>
                          </div>
                        </div>

                        <span className={cn([
                          "text-[10px] py-1 px-3.5 uppercase tracking-wider rounded font-bold",
                          order.status === "delivered" ? "bg-black text-white" : "bg-black/5 text-black"
                        ])}>
                          {order.status}
                        </span>
                      </div>

                      {/* Items */}
                      <div className="flex flex-col divide-y divide-black/5">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex space-x-3.5 py-2.5 first:pt-0 last:pb-0 items-center">
                            <div className="w-12 h-12 relative bg-[#F5F5F5] rounded overflow-hidden flex-shrink-0 flex items-center justify-center">
                              <Image src={item.srcUrl} alt={item.name} fill className="object-contain" referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="text-xs font-semibold text-black block truncate">{item.name}</span>
                              <span className="text-[11px] text-black/50 block mt-0.5">Qty: {item.quantity} | {formatPrice(item.price)}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Shipment Tracking Timeline */}
                      {order.status === "in-transit" && (
                        <div className="pt-4 border-t border-black/5 space-y-4">
                          <span className="text-[10px] uppercase tracking-widest text-black/50 font-bold block">Delivery Tracker (Standard Shipping)</span>
                          <div className="grid grid-cols-4 gap-1 relative text-[10px] md:text-xs font-semibold text-center uppercase tracking-wider text-black/40 pt-4">
                            <div className="absolute top-1 left-0 right-0 h-1 bg-black/5 -z-10" />
                            <div className={cn(["pb-2", order.trackingStep >= 1 ? "text-black border-t-2 border-black" : ""])}>Ordered</div>
                            <div className={cn(["pb-2", order.trackingStep >= 2 ? "text-black border-t-2 border-black" : ""])}>Shipped</div>
                            <div className={cn(["pb-2", order.trackingStep >= 3 ? "text-black border-t-2 border-black" : ""])}>In Transit</div>
                            <div className={cn(["pb-2", order.trackingStep >= 4 ? "text-black border-t-2 border-black" : ""])}>Delivered</div>
                          </div>
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="flex space-x-3 pt-3 border-t border-black/5 justify-end">
                        {order.status === "delivered" && (
                          <button
                            onClick={() => handleRequestReturn(order.id)}
                            className="bg-[#F5F5F5] hover:bg-black hover:text-white transition-all text-[10px] uppercase tracking-widest font-bold py-2.5 px-5 border border-black/5 rounded"
                          >
                            Return Items
                          </button>
                        )}
                        <button className="bg-black hover:bg-black/90 text-white transition-all text-[10px] uppercase tracking-widest font-bold py-2.5 px-5 rounded">
                          Download Invoice
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === "wishlist" && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="border-b border-black/5 pb-4">
                  <h3 className={cn([satoshi.className, "text-xl font-bold uppercase tracking-wider text-black"])}>Your Wishlist</h3>
                  <p className="text-xs text-black/50 mt-1">Staples and designer garments saved for later purchases.</p>
                </div>

                {wishlistItems.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {wishlistItems.map((product) => (
                      <div key={product.id} className="flex flex-col bg-white border border-black/10 rounded-none p-3 space-y-2.5 relative group">
                        <Link
                          href={`${ROUTES.SHOP}/product/${product.id}/${product.name.split(" ").join("-")}`}
                          className="w-full aspect-[4/5] bg-[#F5F5F5] overflow-hidden rounded-none flex items-center justify-center relative"
                        >
                          <Image src={product.srcUrl} alt={product.name} fill className="object-contain" referrerPolicy="no-referrer" />
                        </Link>
                        
                        <div>
                          <strong className="text-xs font-semibold text-black block truncate mb-0.5">{product.name}</strong>
                          <span className="text-xs text-black/60 font-bold">{formatPrice(product.price)}</span>
                        </div>

                        <button
                          onClick={() => handleToggleWishlist(product)}
                          className="w-full py-2 bg-black hover:bg-black/95 text-white text-[10px] uppercase tracking-widest font-bold rounded-none"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 flex flex-col items-center justify-center space-y-4">
                    <Heart className="w-12 h-12 text-black/10" strokeWidth={1.5} />
                    <span className="text-xs uppercase tracking-widest text-black/50 font-bold">Your Wishlist is Empty</span>
                    <p className="text-xs text-black/40 max-w-[240px] leading-relaxed mx-auto">
                      Save your favorite items here to track availability and buy them later.
                    </p>
                    <Link
                      href={ROUTES.SHOP}
                      className="bg-black hover:bg-black/90 text-white text-[10px] uppercase tracking-widest font-bold px-6 py-3 transition-colors inline-block rounded-none"
                    >
                      Explore Shop
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="border-b border-black/5 pb-4 flex justify-between items-center">
                  <div>
                    <h3 className={cn([satoshi.className, "text-xl font-bold uppercase tracking-wider text-black"])}>Saved Addresses</h3>
                    <p className="text-xs text-black/50 mt-1">Manage delivery locations and settings.</p>
                  </div>
                  <button className="bg-black text-white text-[10px] uppercase tracking-widest font-bold py-2.5 px-5 rounded">
                    Add Address
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className="border border-black/10 rounded-[8px] p-5 space-y-4 relative bg-[#FAF9F6]">
                      <div className="flex justify-between items-center">
                        <strong className="text-sm font-semibold text-black">{addr.name}</strong>
                        {addr.isDefault && (
                          <span className="text-[9px] uppercase tracking-wider font-bold bg-black text-white px-2 py-0.5 rounded">Default</span>
                        )}
                      </div>
                      <div className="text-xs text-black/60 leading-relaxed">
                        <div>{addr.flat}, {addr.street}</div>
                        <div>{addr.area}, {addr.city}</div>
                        <div>{addr.state} - {addr.pinCode}</div>
                        <div className="pt-2 font-medium text-black/80">Phone: {addr.phone}</div>
                      </div>
                      <div className="flex space-x-3 pt-2 text-[10px] font-bold uppercase tracking-widest underline justify-end">
                        <button className="text-black/50 hover:text-black">Edit</button>
                        <button className="text-red-600/70 hover:text-red-600">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Coupons Tab */}
            {activeTab === "coupons" && (
              <div className="space-y-8 animate-in fade-in duration-300">
                <div className="border-b border-black/5 pb-4">
                  <h3 className={cn([satoshi.className, "text-xl font-bold uppercase tracking-wider text-black"])}>Offers & Coupons</h3>
                  <p className="text-xs text-black/50 mt-1">Find active promo coupons and referral offers available for your account.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-dashed border-black/25 rounded-[8px] p-5 bg-[#FAF9F6] flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-black uppercase tracking-wider">LYSEE20</span>
                        <span className="text-[10px] font-bold bg-black text-white px-2 py-0.5 rounded">Active</span>
                      </div>
                      <p className="text-xs text-black/60 leading-relaxed">
                        Get 20% off on all clothing items. Copy this code and apply it during checkout.
                      </p>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-black/40 font-bold uppercase tracking-wider pt-3 border-t border-black/5">
                      <span>Expires: 31/12/2026</span>
                      <button onClick={() => {
                        navigator.clipboard.writeText("LYSEE20");
                        alert("Coupon code LYSEE20 copied to clipboard!");
                      }} className="underline text-black font-extrabold hover:opacity-70">Copy Code</button>
                    </div>
                  </div>

                  <div className="border border-dashed border-black/25 rounded-[8px] p-5 bg-[#FAF9F6] flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-bold text-black uppercase tracking-wider">WELCOME10</span>
                        <span className="text-[10px] font-bold bg-black text-white px-2 py-0.5 rounded">Active</span>
                      </div>
                      <p className="text-xs text-black/60 leading-relaxed">
                        Get 10% off on your first order. Cannot be combined with other offers.
                      </p>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-black/40 font-bold uppercase tracking-wider pt-3 border-t border-black/5">
                      <span>Expires: 31/12/2026</span>
                      <button onClick={() => {
                        navigator.clipboard.writeText("WELCOME10");
                        alert("Coupon code WELCOME10 copied to clipboard!");
                      }} className="underline text-black font-extrabold hover:opacity-70">Copy Code</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Return Request Overlay Modal */}
      {returnOrderId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="bg-white max-w-md w-full rounded-[8px] border border-black/10 p-6 space-y-4">
            <h3 className={cn([satoshi.className, "text-base font-bold uppercase tracking-wider text-black"])}>Request Return</h3>
            <p className="text-xs text-black/60 leading-relaxed">
              You are requesting a return for Order <strong>{returnOrderId}</strong> under our 30-day effortless return policy.
            </p>
            
            <div className="space-y-1.5 pt-2">
              <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Reason for Return</label>
              <select className="bg-white border border-black/10 text-xs px-3.5 py-2.5 w-full focus:outline-none focus:border-black">
                <option>Size doesn&apos;t fit / Too large</option>
                <option>Size doesn&apos;t fit / Too small</option>
                <option>Color looks different than expected</option>
                <option>Change of mind</option>
                <option>Defective / Damaged product</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-black/60 font-semibold uppercase tracking-wider block">Return Option</label>
              <select className="bg-white border border-black/10 text-xs px-3.5 py-2.5 w-full focus:outline-none focus:border-black">
                <option>Refund to Original Payment Mode</option>
                <option>Refund to Store Wallet / Gift Card (+10% Bonus)</option>
                <option>Exchange for another size</option>
              </select>
            </div>

            <hr className="border-t-black/10" />

            <div className="flex space-x-3 justify-end">
              <button
                type="button"
                onClick={() => setReturnOrderId(null)}
                className="text-[10px] uppercase tracking-widest font-bold py-2.5 px-5 border border-black/15 rounded"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitReturnRequest}
                className="bg-black hover:bg-black/90 text-white text-[10px] uppercase tracking-widest font-bold py-2.5 px-5 rounded"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-96">
        <div className="w-10 h-10 border-2 border-gray-300 border-r-gray-600 rounded-full animate-spin" />
      </div>
    }>
      <AccountContent />
    </Suspense>
  );
}
