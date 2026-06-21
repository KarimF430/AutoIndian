import type { Metadata, Viewport } from "next";
import { DM_Sans, Bebas_Neue, Space_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas-neue",
  weight: "400",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-mono",
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  themeColor: "#C8102E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://autoindian.com"),
  title: {
    template: "%s | Auto Indian",
    default: "Auto Indian — Premium Automotive Magazine",
  },
  description:
    "Explore the latest in electric vehicles, hypercars, offroad trucks, classic restorations, and motorsport news on Auto Indian.",
  keywords: [
    "automotive magazine",
    "electric vehicles reviews",
    "supercars features",
    "classic cars restoration",
    "offroad trucks test drive",
    "motorsport news India",
    "car specifications comparison",
  ],
  authors: [{ name: "Auto Indian" }],
  creator: "Auto Indian",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://autoindian.com",
    siteName: "Auto Indian",
    title: "Auto Indian — Premium Automotive Magazine",
    description:
      "Explore the latest in electric vehicles, hypercars, offroad trucks, classic restorations, and motorsport news on Auto Indian.",
    images: [
      {
        url: "/og/homepage.jpg",
        width: 1200,
        height: 630,
        alt: "Auto Indian — Premium Automotive Magazine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auto Indian — Premium Automotive Magazine",
    description: "Explore the latest in electric vehicles, hypercars, offroad trucks, classic restorations, and motorsport news on Auto Indian.",
    images: ["/og/homepage.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Organization + WebSite JSON-LD for Google Knowledge Panel and sitelinks
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://autoindian.com/#organization",
      name: "Auto Indian",
      url: "https://autoindian.com",
      logo: {
        "@type": "ImageObject",
        url: "https://autoindian.com/logo-1.png",
        width: 200,
        height: 48,
      },
      sameAs: [
        "https://www.linkedin.com/company/autoindian",
        "https://www.instagram.com/autoindian",
        "https://twitter.com/autoindian",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@autoindian.com",
        contactType: "customer service",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://autoindian.com/#website",
      url: "https://autoindian.com",
      name: "Auto Indian",
      publisher: {
        "@id": "https://autoindian.com/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://autoindian.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${bebasNeue.variable} ${spaceMono.variable}`}
    >
      <head>
        {/* DNS Prefetch + Preconnect for external resources */}
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link
          rel="preconnect"
          href="https://images.unsplash.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Organization + WebSite JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-white text-[#1A1A1A]">
        {/* Skip to content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#C8102E] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
