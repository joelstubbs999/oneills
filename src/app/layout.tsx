import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/data/site";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} | Structural Groundworks & Drainage, Swindon`,
  description:
    "O'Neill Construction Services — structural groundworks, drainage, driveways, patios and brickwork across Swindon and the surrounding areas. Fully insured, engineer-spec and building-regs compliant. Call Shane for a free quote.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e1b18",
};

// LocalBusiness structured data. No street address or opening hours were
// supplied, so those fields are omitted rather than invented — add them
// once Shane confirms. See handover notes.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: site.legalName,
  alternateName: site.name,
  description:
    "Structural groundworks and drainage specialists for extensions and self-build projects, also carrying out driveways, patios, landscaping, brickwork and concrete work across Swindon and the surrounding areas.",
  telephone: site.phoneHref.replace("tel:", ""),
  email: site.email,
  image: "/images/brand/oneill-logo.png",
  priceRange: "££",
  areaServed: {
    "@type": "AdministrativeArea",
    name: site.serviceArea,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.town,
    addressRegion: "Wiltshire",
    addressCountry: "GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${barlowCondensed.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-stone text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
