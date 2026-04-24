import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Preline Shop",
  description: "Preline Shop storefront built with the Next.js App Router.",
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
