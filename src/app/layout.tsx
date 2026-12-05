import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "YNL Realtors — Trusted Real Estate in Faridabad",
  description:
    "Faridabad real estate since the early 1980s: agriculture land, homes and commercial property, backed by an in-house legal cell.",
  keywords: [
    "real estate",
    "homes",
    "properties",
    "real estate business",
    "farm land",
    "realty",
    "agriculture land",
    "land of agriculture",
    "Faridabad real estate",
  ],
  authors: [{ name: "YNL Realtors", url: SITE_URL }],
  publisher: "YNL Realtors",
};

// Google Analytics (GA4) measurement ID for the live property.
const GA_MEASUREMENT_ID = "G-XY7TGBJ5GK";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        {children}
        <Script src="https://forminit.com/sdk/v1/forminit.js" strategy="afterInteractive" />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
