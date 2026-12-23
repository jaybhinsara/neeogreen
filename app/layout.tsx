import type { Metadata } from "next";
import { Suspense } from "react";
import { clashDisplay, instrumentSerif, inter, jetbrainsMono } from "./fonts";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollThumb } from "@/components/ScrollThumb";
import { CookieConsent } from "@/components/CookieConsent";
import { BookCallDialog } from "@/components/BookCallDialog";
import { GoogleTag } from "@/components/GoogleTag";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "AI engineering company",
    "AI chatbot development",
    "LLM integration services",
    "AI development company Surat",
    "web development Surat",
    "PHP development company",
    "hire PHP developers",
    "web design Surat",
    "software engineering Gujarat",
    "web development company Ahmedabad",
    "web design studio Vadodara",
    "software development company Rajkot",
    "website development Gandhinagar",
    "managed IT services Gujarat",
    "cybersecurity services Surat",
    "cloud migration services",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  icons: { icon: "/logo/favicon-source.svg" },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": SITE.serviceCities.join(", "),
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  logo: `${SITE.url}/logo/icon.svg`,
  image: `${SITE.url}/logo/icon.svg`,
  email: SITE.email,
  telephone: SITE.phone,
  vatID: SITE.gstin,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.streetAddress,
    addressLocality: SITE.locality,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: SITE.country,
  },
  areaServed: SITE.serviceCities.map((city) => ({ "@type": "City", name: city })),
  ...(SITE.social.length > 0 && { sameAs: SITE.social.map((s) => s.href) }),
  makesOffer: [
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Engineering" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "PHP Development" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Design" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Software Engineering" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Managed IT Support" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cybersecurity & Data Protection" } },
    { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cloud Solutions" } },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${clashDisplay.variable} ${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-page text-ink">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger -- static, non-user-controlled structured data
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SmoothScroll />
        <CustomCursor />
        <ScrollThumb />
        <CookieConsent />
        <BookCallDialog />
        <Suspense fallback={null}>
          <GoogleTag />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
