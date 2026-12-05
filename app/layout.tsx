import "@/styles/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { Archivo, Lexend_Deca } from "next/font/google";

const display = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-display",
});
const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  variable: "--font-lexend-deca",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alexspark.es"),
  title: {
    default: "Alex Sparkes - Portfolio",
    template: "%s | Alex Sparkes",
  },
  description:
    "Portfolio of Alex Sparkes, software developer and co-founder of Heuro Studios.",
  authors: [{ name: "Alex Sparkes", url: "https://alexspark.es" }],
  creator: "Alex Sparkes",
  publisher: "Alex Sparkes",
  openGraph: {
    title: "Alex Sparkes - Portfolio",
    description:
      "Portfolio of Alex Sparkes, software developer and co-founder of Heuro Studios.",
    type: "website",
    locale: "en_GB",
    siteName: "Alex Sparkes - Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    site: "@alexmsparkes",
    creator: "@alexmsparkes",
    title: "Alex Sparkes - Portfolio",
    description:
      "Portfolio of Alex Sparkes, software developer and co-founder of Heuro Studios.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ecede8" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Alex Sparkes",
    url: "https://alexspark.es",
    jobTitle: "Co-Founder",
    email: "mailto:alexsparkes@gmail.com",
    sameAs: [
      "https://github.com/alexsparkes",
      "https://www.linkedin.com/in/alex-sparkes/",
      "https://x.com/alexmsparkes",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Heuro Studios Limited",
      url: "https://heuro.studio",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Hull",
    },
  };

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          display.variable,
          lexendDeca.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main"
            className="lexend sr-only z-[70] rounded-md bg-foreground px-4 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
          >
            Skip to content
          </a>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
        <SpeedInsights />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="d3d9c5ac-fa9b-4b75-87fb-d7328affac4c"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
