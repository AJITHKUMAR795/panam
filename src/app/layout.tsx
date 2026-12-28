import type { Metadata } from "next";
import "./globals.css";
import { PanamProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Panam — Every rupee, yours and shared.",
  description:
    "An ad-free expense tracker for India. See where your money goes, track your salary-day month, split bills, and settle up with UPI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Instrument+Serif:ital@0;1&family=Kalam:wght@400;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#111111] text-[#f5f3ee] antialiased selection:bg-[#f97316]/30 selection:text-white">
        <PanamProvider>{children}</PanamProvider>
      </body>
    </html>
  );
}
