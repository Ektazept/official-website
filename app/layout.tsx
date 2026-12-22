import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ektazept - IT Solution Company",
  description:
    "Independent digital product studio. We partner with you to shape bold ideas into performant web applications, cloud systems, and SaaS platforms.",
  icons: {
    icon: "/img/favicon.png",
    shortcut: "/img/favicon.png",
    apple: "/img/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/img/favicon.png" type="image/png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
