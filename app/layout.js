import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { site, social } from "@/data/site";
import { images } from "@/data/images";
import "./globals.css";

const figtree = localFont({ src: "./fonts/Figtree.woff2", variable: "--font-figtree", weight: "300 900", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} (WUST) | Alexandria, Virginia`, template: `%s | ${site.shortName}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, type: "website", images: [images.commencement.src] },
};

export const viewport = { themeColor: "#17264f" };

const schema = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: new URL(images.logo.src, site.url).href,
  foundingDate: String(site.founded),
  telephone: site.phone.href.replace("tel:", ""),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  sameAs: social.map((s) => s.href),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={figtree.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 bg-gold px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to main content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="pt-18 outline-none xl:pt-37.5">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
