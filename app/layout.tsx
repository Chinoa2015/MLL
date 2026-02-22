import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RefundExpert — Get Your Israir Refund",
  description:
    "AI-powered tool to help you claim refunds and compensation from Israir airline under Israeli law and EU 261/2004.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geist.className} bg-gray-50 min-h-screen`}>
        <Header />
        <main>{children}</main>
        <footer className="bg-navy text-white/60 text-xs text-center py-6 mt-16">
          <p>
            RefundExpert is an independent tool. Not affiliated with Israir Airlines.
          </p>
          <p className="mt-1">
            Based on Israeli Aviation Services Law 5772-2012 and EU Regulation 261/2004.
          </p>
        </footer>
      </body>
    </html>
  );
}
