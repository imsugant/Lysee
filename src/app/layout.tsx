import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { satoshi } from "@/styles/fonts";
import Header from "@/components/homepage/Header";
import Footer from "@/components/layout/Footer";
// import HolyLoader from "holy-loader";
import Providers from "./providers";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.website),
  title: `${BRAND.name} | Custom Printed & Everyday Essentials`,
  description: `Discover ${BRAND.name}, the destination for custom printed and everyday essentials. Shop our curated collections of oversized tees, minimalist apparel, and custom graphic prints.`,
  keywords: [
    BRAND.name,
    "Custom Printed Apparel",
    "Everyday Essentials",
    "Oversized Tees",
    "Graphic Prints",
    "Minimalist Streetwear",
    "Custom Clothing",
    "D2C Brand India"
  ],
  applicationName: BRAND.name,
  authors: [{ name: BRAND.name }],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: `${BRAND.name} | Custom Printed & Everyday Essentials`,
    description: `Discover ${BRAND.name}, the destination for custom printed and everyday essentials. Shop our curated collections.`,
    url: BRAND.website,
    siteName: BRAND.name,
    images: [
      {
        url: "/images/pic1.png",
        width: 1200,
        height: 630,
        alt: `${BRAND.name} Custom Printed & Everyday Essentials`,
      },
    ],
    locale: BRAND.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | Custom Printed & Everyday Essentials`,
    description: `Discover ${BRAND.name}, the destination for custom printed and everyday essentials. Shop our curated collections.`,
    images: ["/images/pic1.png"],
  },
  alternates: {
    canonical: BRAND.website,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={satoshi.className}>
        {/* <HolyLoader color="#868686" /> */}
        <Providers>
          <Header />
          {children}
        </Providers>
        <Footer />
      </body>
    </html>
  );
}
