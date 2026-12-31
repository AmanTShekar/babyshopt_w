import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { DeviceTierEffect } from "@/components/device-tier-effect";
import { ServiceWorkerRegister } from "@/components/sw-register";
import { ShopProvider } from "@/components/shop-provider";
import { Navbar } from "@/components/layout/navbar";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { Footer } from "@/components/layout/footer";
import { CartDrawerLazy } from "@/components/layout/cart-drawer-lazy";
import { shopConfig } from "@/config/shop";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(shopConfig.siteUrl),
  title: {
    default: `${shopConfig.name} | ${shopConfig.tagline}`,
    template: `%s · ${shopConfig.name}`,
  },
  description: shopConfig.description,
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f9fe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="flex min-h-svh flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-button focus:px-5 focus:text-ui focus:font-semibold focus:text-button-text focus:shadow-tinted"
        >
          Skip to content
        </a>
        <MotionProvider>
          <DeviceTierEffect />
          <ServiceWorkerRegister />
          <ShopProvider>
            <Suspense fallback={<div className="sticky top-0 z-30 h-[4.25rem] w-full bg-page/90 lg:h-20" />}>
              <Navbar />
            </Suspense>
            <div className="flex flex-1 flex-col">{children}</div>
            <Footer />
            <div className="h-20 bg-night lg:hidden" aria-hidden="true" />
            <Suspense fallback={null}>
              <MobileTabBar />
            </Suspense>
            <CartDrawerLazy />
          </ShopProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
