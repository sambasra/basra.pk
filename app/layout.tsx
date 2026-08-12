import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { ToastProvider } from "@/components/ui/Toast";
import { ShopProvider } from "@/lib/context/ShopContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Basra.pk — Authentic Electronics Marketplace",
  description:
    "Shop verified fast chargers, noise-cancelling audio, smartwatches, power banks, and tech accessories with nationwide delivery across Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-white text-[#181818]">
        <ShopProvider>
          <ToastProvider>
            <Header />
            <MobileHeader />
            <main className="flex-1 max-w-[1480px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 pb-16">
              {children}
            </main>
            <Footer />
            <MobileBottomNav />
          </ToastProvider>
        </ShopProvider>
      </body>
    </html>
  );
}
