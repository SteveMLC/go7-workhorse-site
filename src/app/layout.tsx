import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import {
  DESK_LINE,
  NO_HOST_CLAIM,
  PRODUCT_NAME,
  SHARE_PICTURE,
  SITE_ORIGIN,
  picture,
  softwareApplicationJsonLdScript,
} from "@/lib/site";
import "./globals.css";

/** One variable file, cut to the Latin letters the site uses. Its licence is fonts/OFL.txt. */
const archivo = localFont({
  src: "./fonts/Archivo.woff2",
  variable: "--font-archivo",
  weight: "400 800",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: `${PRODUCT_NAME} — ${DESK_LINE}`,
  description: `${DESK_LINE} ${NO_HOST_CLAIM} Native desktop for Windows and macOS.`,
  icons: { icon: picture("/favicon.ico"), apple: picture("/apple-touch-icon.png") },
  openGraph: {
    title: PRODUCT_NAME,
    description: DESK_LINE,
    url: SITE_ORIGIN,
    siteName: PRODUCT_NAME,
    images: [SHARE_PICTURE],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PRODUCT_NAME,
    description: DESK_LINE,
    images: [SHARE_PICTURE.url],
  },
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "LLM source" },
        { url: "/llms-full.txt", title: "LLM full brief" },
      ],
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#111214",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const softwareJsonLd = softwareApplicationJsonLdScript();

  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Marks JS before first paint: the drawn desk waits for it, and the no-JS clips step aside. */}
        <script
          key="document-js-flag"
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          key="software-application-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: softwareJsonLd }}
        />
        <GoogleAnalytics />
      </head>
      <body>{children}</body>
    </html>
  );
}
