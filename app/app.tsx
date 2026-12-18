"use client";

import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";

export default function AppWrapper({ 
  children,
}: { 
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
