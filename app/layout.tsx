import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://imperial-dishdasha.example"),
  title: {
    default: "Imperial Dishdasha | Omani Luxury Tailoring",
    template: "%s | Imperial Dishdasha"
  },
  description:
    "Imperial Dishdasha is a luxury Omani tailoring house for men who expect heritage, precision, exclusivity, and world-class service.",
  keywords: [
    "Imperial Dishdasha",
    "Omani dishdasha",
    "luxury tailoring Oman",
    "bespoke dishdasha",
    "GCC menswear"
  ],
  openGraph: {
    title: "Imperial Dishdasha",
    description: "Omani heritage meets world-class luxury tailoring.",
    url: "https://imperial-dishdasha.example",
    siteName: "Imperial Dishdasha",
    images: [
      {
        url: "/images/hero-omani-gentleman.png",
        width: 1600,
        height: 900,
        alt: "Luxury Omani gentleman wearing an Imperial Dishdasha"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Imperial Dishdasha",
    description: "Crafted for men of distinction.",
    images: ["/images/hero-omani-gentleman.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3D0010"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: "Imperial Dishdasha",
    description: "Luxury Omani tailoring house specializing in bespoke dishdasha.",
    areaServed: "Oman",
    url: "https://imperial-dishdasha.example",
    image: "/images/hero-omani-gentleman.png"
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
