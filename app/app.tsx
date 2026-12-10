"use client";

import { useState } from "react";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import ContactDialog from "@/components/dialog/contact-dialog";

export default function AppWrapper({ 
  children,
  onSetContactOpen 
}: { 
  children: React.ReactNode;
  onSetContactOpen?: (open: boolean) => void;
}) {
  const [contactOpen, setContactOpen] = useState(false);

  const handleSetContactOpen = (open: boolean) => {
    setContactOpen(open);
    onSetContactOpen?.(open);
  };

  return (
    <>
      <Navbar onOpenContact={() => handleSetContactOpen(true)} />
      <main>{children}</main>
      <Footer />
      {contactOpen && <ContactDialog onClose={() => handleSetContactOpen(false)} />}
    </>
  );
}
