import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Preloader } from "@/components/layout/Preloader";
import { IntroProvider } from "@/components/providers/IntroProvider";
import { PageTransitionProvider } from "@/components/providers/PageTransition";
import { SmoothScrollProvider } from "@/components/providers/SmoothScroll";
import { JsonLd } from "@/components/shared/JsonLd";
import { INTRO_STORAGE_KEY } from "@/lib/constants";
import { offices, site, socials } from "@/lib/site";
import "./globals.css";

// Self-hosted variable fonts (SIL OFL) — no build-time dependency on Google Fonts.
const display = localFont({
  src: "../fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
  preload: true,
});

// Brand face (matches the logo) — used for the landing hero.
const brand = localFont({
  src: "../fonts/Comfortaa-Variable.woff2",
  variable: "--font-comfortaa",
  weight: "300 700",
  display: "swap",
  preload: true,
});

const body = localFont({
  src: "../fonts/Figtree-Variable.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software development company",
    "web development company Dubai",
    "app development company Dubai",
    "web development company Kochi",
    "mobile app development Kerala",
    "website development UAE",
    "web development",
    "mobile app development",
    "Next.js development",
    "automation testing",
    "machine learning solutions",
    "website maintenance",
    "affordable web design",
    "Brotobros",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@brotobros_",
    creator: "@brotobros_",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#050308",
  colorScheme: "dark",
};

// Runs before paint: enables JS-only styles and skips the preloader on repeat visits.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}'))d.dataset.intro='seen'}catch(e){}})();`;

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/brotobros-icon-512.png`,
  image: `${site.url}/opengraph-image`,
  email: site.email,
  telephone: `+${offices[0].phone.digits}`,
  address: offices.map((office) => ({
    "@type": "PostalAddress",
    addressLocality: office.city,
    addressRegion: office.countryCode === "IN" ? office.region : office.city,
    addressCountry: office.countryCode,
  })),
  contactPoint: offices.map((office) => ({
    "@type": "ContactPoint",
    telephone: `+${office.phone.digits}`,
    contactType: "customer service",
  })),
  areaServed: "Worldwide",
  sameAs: socials.map((s) => s.href),
  knowsAbout: [
    "Full-stack development",
    "Mobile app development",
    "Automation testing",
    "Machine learning",
    "Website maintenance",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${brand.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`[data-preloader]{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only rounded-full bg-snow px-5 py-3 text-void focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200"
        >
          Skip to content
        </a>
        <IntroProvider>
          <SmoothScrollProvider>
            <PageTransitionProvider>
              <Preloader />
              <Header />
              <div data-page>
                <main id="main">{children}</main>
                <Footer />
              </div>
              <FloatingWhatsApp />
            </PageTransitionProvider>
          </SmoothScrollProvider>
        </IntroProvider>
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
