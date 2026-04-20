import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FairDealAssist | Fair Deal Application Assistance Ireland",
    template: "%s | FairDealAssist",
  },
  description:
    "Professional Fair Deal (Nursing Home Support Scheme) application assistance from a qualified Chartered Accountant (FCA). Nationwide service from Dublin. Call (01) 289 2400.",
  keywords: [
    "Fair Deal scheme Ireland",
    "Nursing Home Support Scheme",
    "Fair Deal application help",
    "Fair Deal consultant Dublin",
    "Fair Deal assistance Ireland",
    "nursing home application Ireland",
  ],
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://www.fairdealassist.ie",
    siteName: "FairDealAssist",
    title: "FairDealAssist | Fair Deal Application Assistance Ireland",
    description:
      "Professional Fair Deal application assistance from Eamon O'Brien FCA, a PwC-trained Chartered Accountant with 35 years' experience. Nationwide service from Dublin.",
  },
  alternates: {
    canonical: "https://www.fairdealassist.ie",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IE" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
