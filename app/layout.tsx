import siteData from "@/util/site-data.json";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: siteData.metadata.title,
  description: siteData.metadata.description,
  icons: {
    icon: siteData.metadata.favicon,
    shortcut: siteData.metadata.favicon,
    apple: siteData.metadata.favicon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
