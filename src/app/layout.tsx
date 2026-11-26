import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, IBM_Plex_Sans_Arabic } from "next/font/google";
import { SITE_URL } from "@/lib/assets";
import "./globals.css";

const dm = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display-face",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ar",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CELT Educational Consultancy Centre | Education you can believe in",
    template: "%s | CELT Educational Consultancy Centre",
  },
  description:
    "Over 18 years of education advisory in Hawally, Kuwait. OTHM diplomas, UK bachelor’s and master’s top-ups, University of the Punjab associate degrees, ACCA, test preparation, and study abroad. Talk to a CELT advisor.",
  keywords: [
    "CELT",
    "education consultancy Kuwait",
    "OTHM",
    "UK top-up degree",
    "Hawally",
    "study abroad Kuwait",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "CELT Educational Consultancy Centre",
    description:
      "Trusted education advisory in Hawally, Kuwait. Over 18 years of success stories. Talk to our advisor about diplomas, UK top-up degrees, and study abroad.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "CELT Educational Consultancy Centre" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CELT Educational Consultancy Centre",
    description: "Over 18 years of education advisory in Hawally, Kuwait. Talk to our advisor.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070B1E",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "CELT Educational Consultancy Centre",
  url: SITE_URL,
  logo: `${SITE_URL}/celt-logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  email: "info@ccc-edu.org",
  telephone: "+965-6042-4582",
  sameAs: ["https://ccc-edu.org", "https://www.instagram.com/ccc_kw/"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Floor 5, Office 508, Al-Rehab Complex, Tunisia Street",
    addressLocality: "Hawally",
    addressCountry: "KW",
  },
  openingHours: ["Sa-We 12:00-20:00", "Th 12:00-17:00"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dm.variable} ${display.variable} ${arabic.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
