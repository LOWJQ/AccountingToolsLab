import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { SiteTelemetry } from "@/components/analytics/SiteTelemetry";
import "./globals.css";
import { CurrencyProvider } from "@/components/currency/CurrencyProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { createOrganizationSchema, createWebsiteSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/seo/site";
import { navigationMenus } from "@/lib/data/navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "AccountingToolsLab | Free Invoice Generator and Accounting Tools",
    template: "%s | AccountingToolsLab"
  },
  description: "Free accounting tools and guides for learners and small businesses.",
  alternates: {
    canonical: `${siteConfig.url}/`
  },
  openGraph: {
    title: "AccountingToolsLab",
    description: "Free accounting tools and guides for learners and small businesses.",
    url: `${siteConfig.url}/`,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage.url,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AccountingToolsLab",
    description: "Free accounting tools and guides for learners and small businesses.",
    images: [siteConfig.ogImage.url]
  },
  // No `icons` block: app/favicon.ico, app/icon.png, and app/apple-icon.png
  // are file conventions Next already emits. Declaring them here overrode the
  // convention and shipped a duplicate favicon.ico link plus a 120 KB PNG.
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en-MY" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {/* Emitted here rather than on the homepage so the @id references
            other nodes make (Article publisher, WebSite publisher) resolve
            on every page instead of dangling. */}
        <JsonLd data={createOrganizationSchema()} />
        <JsonLd data={createWebsiteSchema()} />
        <CurrencyProvider>
          <Header menus={navigationMenus} />
          {children}
          <Footer />
        </CurrencyProvider>
        <SiteTelemetry />
      </body>
    </html>
  );
}
