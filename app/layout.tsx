import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Lora } from "next/font/google";
import "../styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import Script from "next/script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brandbtss.vercel.app"),
  title: {
    template: "%s | BrandBTSS",
    default: "BrandBTSS | Research-Based Buying Guides",
  },
  description: "Compare desk setup gear, air purifiers, cordless vacuums and grooming appliances in India with independent buying guides.",
  keywords: ["desk setup India", "best air purifier India", "cordless vacuum comparison", "electric trimmer reviews", "product comparison"],
  authors: [{ name: "BrandBTSS Editorial Team" }],
  creator: "BrandBTSS Group",
  publisher: "BrandBTSS",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "BrandBTSS | Research-Based Buying Guides",
    description: "Compare products for your desk, home and grooming routine using documented specifications and practical buying advice.",
    url: "https://brandbtss.vercel.app",
    siteName: "BrandBTSS",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BrandBTSS | Research-Based Buying Guides",
    description: "Independent research-based buying guides.",
    creator: "@brandbtss",
  },
  verification: {
    google: ["66zXTZglbuwn4uS0OUImvYPBYOChLjfgMldBeCY9FqM", "NIwnNYB3p_0N8P4O1MbK4XmX-_3bHmN_lJcJCMuamYw"],
    other: {
      "impact-site-verification": "dc749584-c500-4202-8f68-62133a110eac",
    },
  },
  other: {
    "impact-site-verification": "dc749584-c500-4202-8f68-62133a110eac",
  },
};

export const viewport: Viewport = {
  themeColor: "#4f46e5", // Indigo 600
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Public GTM container explicitly supplied for BrandBTSS production.
  const gtmId = "GTM-NHLLG7BD";

  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${outfit.variable} h-full antialiasedScroll`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              title="Google Tag Manager"
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {gtmId && (
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
        )}
        
        {/* Navigation header */}
        <Header />
        
        {/* Main Content Pages */}
        <main className="flex-1 w-full">{children}</main>
        
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
