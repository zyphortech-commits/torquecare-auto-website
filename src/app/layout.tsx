import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JSONLD from "@/components/seo/JSONLD";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title:
    "TorqueCare Auto Garage | Trusted Car Repair & Service in Mumbai/Thane",
  description:
    "Professional car repair, servicing, detailing, and emergency roadside assistance in Mumbai and Thane. Trusted, transparent, and fast service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <JSONLD />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
