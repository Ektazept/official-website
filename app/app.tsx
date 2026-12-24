"use client";

import { DM_Sans } from "next/font/google";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });

export default function AppWrapper({ 
  children,
}: { 
  children: React.ReactNode;
}) {
  return (
    <div className={`${dmSans.variable} public-site`}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
