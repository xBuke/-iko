import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinarija Điko | Boutique vinarija, Dusina Vrgorac",
  description:
    "Obiteljska boutique vinarija OPG Kalajžić iz sela Dusina, Vrgorac. Maraština, Merlot i Rosé iz srca dalmatinskog krša.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="hr" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen font-body">
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
